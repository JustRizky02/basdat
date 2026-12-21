import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../config/firebase";
import {
    HomeModernIcon,
    UsersIcon,
    ClipboardDocumentListIcon,
    BanknotesIcon,
} from "@heroicons/react/24/solid";

const STATUS_STYLES = {
    Pending: "bg-[#fdf1dc] text-[#b8790b]",
    Confirmed: "bg-[#e3f8ec] text-[#1e8f5f]",
    Cancelled: "bg-[#fdecea] text-[#c0392b]",
};

const EMPTY_STATUS_COUNTS = { Pending: 0, Confirmed: 0, Cancelled: 0 };

const CARD_SHADOW = "shadow-[0_4px_16px_rgba(20,40,60,0.06)]";

const formatCurrency = (value) =>
    new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
    }).format(value);

const AdminDashboard = () => {
    const [stats, setStats] = useState(null);
    const [recentReservations, setRecentReservations] = useState([]);
    const [loading, setLoading] = useState(true);
    // Kept separate from `stats` so the status bar starts at 0% and can
    // transition to its real width right after mount (a CSS transition on
    // `width` only animates when the value changes, not on first paint).
    const [barWidths, setBarWidths] = useState(EMPTY_STATUS_COUNTS);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const [villaSnap, userSnap, reservationSnap] = await Promise.all([
                    getDocs(collection(db, "villas")),
                    getDocs(collection(db, "users")),
                    getDocs(collection(db, "reservations")),
                ]);

                const reservations = reservationSnap.docs.map((docSnap) => ({
                    id: docSnap.id,
                    ...docSnap.data(),
                }));

                const revenue = reservations.reduce(
                    (sum, r) => sum + (Number(r.price) || 0),
                    0,
                );

                const statusCounts = reservations.reduce(
                    (acc, r) => {
                        const status = r.status || "Pending";
                        acc[status] = (acc[status] || 0) + 1;
                        return acc;
                    },
                    { ...EMPTY_STATUS_COUNTS },
                );

                const sortedRecent = [...reservations]
                    .sort(
                        (a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0),
                    )
                    .slice(0, 5);

                setStats({
                    totalVillas: villaSnap.size,
                    totalUsers: userSnap.size,
                    totalReservations: reservationSnap.size,
                    revenue,
                    statusCounts,
                });
                setRecentReservations(sortedRecent);
            } catch (error) {
                console.error("Error fetching dashboard data:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    useEffect(() => {
        if (!stats) return;
        // Wait one frame after the data (and its 0-width bar) has painted,
        // then set the real widths so the browser animates the transition.
        const frame = requestAnimationFrame(() => setBarWidths(stats.statusCounts));
        return () => cancelAnimationFrame(frame);
    }, [stats]);

    const cards = stats
        ? [
            {
                label: "Total Villa",
                value: stats.totalVillas,
                icon: HomeModernIcon,
                accent: "bg-[linear-gradient(135deg,#2980b9,#6fb3e0)]",
            },
            {
                label: "Total Pengguna",
                value: stats.totalUsers,
                icon: UsersIcon,
                accent: "bg-[linear-gradient(135deg,#8e44ad,#c58de0)]",
            },
            {
                label: "Total Reservasi",
                value: stats.totalReservations,
                icon: ClipboardDocumentListIcon,
                accent: "bg-[linear-gradient(135deg,#d68910,#f5c26b)]",
            },
            {
                label: "Estimasi Pendapatan",
                value: formatCurrency(stats.revenue),
                icon: BanknotesIcon,
                accent: "bg-[linear-gradient(135deg,#1e8f5f,#5fd6a2)]",
            },
        ]
        : [];

    const totalForBar = stats
        ? Math.max(
            stats.statusCounts.Pending +
            stats.statusCounts.Confirmed +
            stats.statusCounts.Cancelled,
            1,
        )
        : 1;

    const segmentClass =
        "h-full transition-[width] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]";

    return (
        <div className="font-segoe">
            <div className="mb-6 animate-dash-fade-down">
                <h1 className="mb-1 text-[1.9rem] font-extrabold text-[#1a2b3c]">
                    Dashboard
                </h1>
                <p className="text-[0.95rem] text-[#7a8894]">
                    Ringkasan aktivitas StayCationer.
                </p>
            </div>

            {loading ? (
                <div className="mb-7 grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-[18px]">
                    {[1, 2, 3, 4].map((i) => (
                        <div
                            key={i}
                            className="h-[84px] animate-shimmer rounded-[14px] bg-[linear-gradient(90deg,#eef1f4_25%,#f7f9fb_37%,#eef1f4_63%)] bg-[length:400%_100%]"
                        />
                    ))}
                </div>
            ) : (
                <div className="mb-7 grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-[18px]">
                    {cards.map((card, index) => {
                        const Icon = card.icon;
                        return (
                            <div
                                key={card.label}
                                className={`flex animate-dash-fade-up items-center gap-4 rounded-[14px] bg-white p-5 transition-[transform,box-shadow] duration-200 ease-[ease] hover:-translate-y-1 hover:shadow-[0_10px_28px_rgba(20,40,60,0.12)] max-[480px]:p-4 ${CARD_SHADOW}`}
                                style={{ animationDelay: `${index * 0.08}s` }}
                            >
                                <div
                                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${card.accent}`}
                                >
                                    <Icon className="h-6 w-6 text-white" />
                                </div>
                                <div className="flex min-w-0 flex-col">
                                    <span className="overflow-hidden text-ellipsis whitespace-nowrap text-[1.4rem] font-extrabold leading-[1.2] text-[#1a2b3c]">
                                        {card.value}
                                    </span>
                                    <span className="mt-0.5 text-[0.85rem] text-[#8a97a3]">
                                        {card.label}
                                    </span>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

            {!loading && stats && (
                <div className="grid grid-cols-[repeat(auto-fit,minmax(320px,1fr))] gap-5">
                    {/* Status Reservasi */}
                    <div
                        className={`animate-dash-fade-up-panel rounded-[14px] bg-white p-[22px] max-[480px]:p-[18px] ${CARD_SHADOW}`}
                    >
                        <h2 className="mb-[18px] text-[1.05rem] font-bold text-[#1a2b3c]">
                            Status Reservasi
                        </h2>

                        <div className="mb-4 flex h-3.5 w-full overflow-hidden rounded-full bg-[#eef1f4]">
                            <div
                                className={`${segmentClass} bg-[#f2b134]`}
                                style={{ width: `${(barWidths.Pending / totalForBar) * 100}%` }}
                            />
                            <div
                                className={`${segmentClass} bg-[#2ecc71]`}
                                style={{
                                    width: `${(barWidths.Confirmed / totalForBar) * 100}%`,
                                }}
                            />
                            <div
                                className={`${segmentClass} bg-[#e74c3c]`}
                                style={{
                                    width: `${(barWidths.Cancelled / totalForBar) * 100}%`,
                                }}
                            />
                        </div>

                        <ul className="m-0 flex list-none flex-wrap gap-[18px] p-0">
                            <li className="flex items-center gap-2 text-[0.9rem] text-[#556]">
                                <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#f2b134]" />
                                Pending{" "}
                                <strong className="text-[#1a2b3c]">
                                    {stats.statusCounts.Pending}
                                </strong>
                            </li>
                            <li className="flex items-center gap-2 text-[0.9rem] text-[#556]">
                                <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#2ecc71]" />
                                Confirmed{" "}
                                <strong className="text-[#1a2b3c]">
                                    {stats.statusCounts.Confirmed}
                                </strong>
                            </li>
                            <li className="flex items-center gap-2 text-[0.9rem] text-[#556]">
                                <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#e74c3c]" />
                                Cancelled{" "}
                                <strong className="text-[#1a2b3c]">
                                    {stats.statusCounts.Cancelled}
                                </strong>
                            </li>
                        </ul>
                    </div>

                    {/* Reservasi Terbaru */}
                    <div
                        className={`animate-dash-fade-up-panel rounded-[14px] bg-white p-[22px] max-[480px]:p-[18px] ${CARD_SHADOW}`}
                    >
                        <h2 className="mb-[18px] text-[1.05rem] font-bold text-[#1a2b3c]">
                            Reservasi Terbaru
                        </h2>

                        {recentReservations.length > 0 ? (
                            <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
                                {recentReservations.map((r, index) => (
                                    <li
                                        key={r.id}
                                        className="flex animate-dash-fade-up-item items-center justify-between gap-3 rounded-[10px] bg-[#f8fafb] px-[14px] py-3 transition-[background-color,transform] duration-200 ease-[ease] hover:translate-x-[3px] hover:bg-[#eef4f9]"
                                        style={{ animationDelay: `${index * 0.07}s` }}
                                    >
                                        <div className="flex min-w-0 flex-col">
                                            <span className="overflow-hidden text-ellipsis whitespace-nowrap text-[0.92rem] font-semibold text-[#1a2b3c]">
                                                {r.userName || "Tamu"}
                                            </span>
                                            <span className="overflow-hidden text-ellipsis whitespace-nowrap text-[0.82rem] text-[#8a97a3]">
                                                {r.villaName}
                                            </span>
                                        </div>
                                        <span
                                            className={`shrink-0 rounded-full px-3 py-[5px] text-[0.78rem] font-bold ${
                                                STATUS_STYLES[r.status] || STATUS_STYLES.Pending
                                            }`}
                                        >
                                            {r.status || "Pending"}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="py-5 text-center text-[0.9rem] text-[#9aa5ae]">
                                Belum ada reservasi.
                            </p>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
