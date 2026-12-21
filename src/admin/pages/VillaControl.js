import { collection, deleteDoc, doc, getDocs } from "firebase/firestore";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { db } from "../../config/firebase";
import {
    HomeModernIcon,
    PencilSquareIcon,
    PlusIcon,
    TrashIcon,
} from "@heroicons/react/24/outline";
import AdminPageHeader from "../components/AdminPageHeader";

const primaryBtn =
    "inline-flex cursor-pointer items-center gap-2 rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white shadow-[0_4px_14px_rgba(41,128,185,0.35)] transition-all duration-200 ease-[ease] hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-[0_8px_20px_rgba(41,128,185,0.45)] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0";
const ghostBtn =
    "cursor-pointer rounded-lg border-[1.5px] border-[#dde4ea] px-5 py-2.5 text-sm font-semibold text-[#556] transition-colors duration-200 ease-[ease] hover:border-[#c7d1d9] hover:bg-[#f6fafd] disabled:cursor-not-allowed disabled:opacity-60";
const iconBtnBase =
    "flex h-8 w-8 items-center justify-center rounded-lg transition-colors duration-200 ease-[ease]";
const editIconBtn = `${iconBtnBase} bg-[#eaf4fb] text-brand hover:bg-brand hover:text-white`;
const deleteIconBtn = `${iconBtnBase} bg-[#fdecea] text-[#d64545] hover:bg-[#e74c3c] hover:text-white`;

const formatPrice = (value) =>
    new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
    }).format(Number(value) || 0);

const VillaControl = () => {
    const [villas, setVillas] = useState([]);
    const [loading, setLoading] = useState(true);
    const [deleteTarget, setDeleteTarget] = useState(null);
    const [deleting, setDeleting] = useState(false);
    const [toast, setToast] = useState(null);
    const navigate = useNavigate();
    const location = useLocation();

    const fetchVillas = async () => {
        try {
            const villasCollection = collection(db, "villas");
            const villaSnapshot = await getDocs(villasCollection);
            const villaList = villaSnapshot.docs.map((docSnap) => ({
                id: docSnap.id,
                ...docSnap.data(),
            }));
            setVillas(villaList);
        } catch (error) {
            console.error("Error fetching villas: ", error);
            setToast({ type: "error", message: "Gagal memuat data villa." });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchVillas();
    }, []);

    // Menampilkan toast kiriman dari halaman Tambah/Ubah Villa setelah redirect,
    // lalu membersihkan state supaya tidak muncul lagi saat halaman di-refresh.
    useEffect(() => {
        if (location.state?.toast) {
            setToast(location.state.toast);
            navigate(location.pathname, { replace: true, state: {} });
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useEffect(() => {
        if (!toast) return undefined;
        const timer = setTimeout(() => setToast(null), 3000);
        return () => clearTimeout(timer);
    }, [toast]);

    const handleDelete = async () => {
        if (!deleteTarget) return;
        setDeleting(true);
        try {
            await deleteDoc(doc(db, "villas", deleteTarget.id));
            setVillas((prev) => prev.filter((v) => v.id !== deleteTarget.id));
            setToast({ type: "success", message: "Villa berhasil dihapus." });
            setDeleteTarget(null);
        } catch (error) {
            console.error("Error deleting villa: ", error);
            setToast({ type: "error", message: "Gagal menghapus villa." });
        } finally {
            setDeleting(false);
        }
    };

    const gotoAddVilla = () => {
        navigate("/admin/add-villa");
    };

    const gotoEditVilla = (id) => {
        navigate(`/admin/edit-villa/${id}`);
    };

    return (
        <div className="font-segoe">
            <AdminPageHeader
                icon={HomeModernIcon}
                title="Daftar Villa"
                subtitle="Kelola seluruh unit villa yang tersedia"
            >
                <button onClick={gotoAddVilla} className={primaryBtn}>
                    <PlusIcon className="h-4 w-4" />
                    Tambah Villa
                </button>
            </AdminPageHeader>

            <div className="overflow-hidden rounded-2xl bg-white shadow-[0_4px_16px_rgba(20,40,60,0.06)]">
                <div className="overflow-x-auto">
                    <table className="table w-full">
                        <thead>
                        <tr className="border-b border-[#eef1f4] bg-[#f8fafb] text-[0.76rem] uppercase tracking-wide text-[#8a97a3]">
                            <th className="text-center">#</th>
                            <th className="text-center">Foto</th>
                            <th className="text-center">Nama Villa</th>
                            <th className="text-center">Lokasi</th>
                            <th className="text-center">Harga per Malam</th>
                            <th className="text-center">Kapasitas</th>
                            <th className="text-center">Aksi</th>
                        </tr>
                        </thead>
                        <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan={7} className="py-14 text-center">
                                    <span className="loading loading-spinner loading-md text-brand"></span>
                                </td>
                            </tr>
                        ) : villas.length === 0 ? (
                            <tr>
                                <td colSpan={7} className="py-14 text-center text-[#9aa5ae]">
                                    Belum ada data villa.
                                </td>
                            </tr>
                        ) : (
                            villas.map((villa, index) => (
                                <tr
                                    key={villa.id}
                                    className="animate-dash-fade-up-item border-b border-[#f3f5f7] transition-colors duration-150 ease-[ease] last:border-b-0 hover:bg-[#f8fafb]"
                                    style={{ animationDelay: `${Math.min(index, 8) * 0.05}s` }}
                                >
                                    <td className="text-center text-[#8a97a3]">{index + 1}</td>
                                    <td className="text-center">
                                        {villa.images?.[0] ? (
                                            <img
                                                src={villa.images[0]}
                                                alt={villa.name}
                                                className="mx-auto h-12 w-16 rounded-lg object-cover shadow-[0_2px_6px_rgba(0,0,0,0.12)]"
                                            />
                                        ) : (
                                            <span className="text-xs text-[#c2ccd3]">
                          Tidak ada
                        </span>
                                        )}
                                    </td>
                                    <td className="text-center font-medium text-[#1a2b3c]">
                                        {villa.name}
                                    </td>
                                    <td className="text-center text-[#556]">
                                        {villa.location}
                                    </td>
                                    <td className="text-center font-semibold text-[#1a2b3c]">
                                        {formatPrice(villa.price_per_night)}
                                    </td>
                                    <td className="text-center text-[#556]">
                                        {villa.capacity} orang
                                    </td>
                                    <td className="text-center">
                                        <div className="flex justify-center gap-2">
                                            <button
                                                onClick={() => gotoEditVilla(villa.id)}
                                                className={editIconBtn}
                                                title="Ubah villa"
                                                aria-label="Ubah villa"
                                            >
                                                <PencilSquareIcon className="h-4 w-4" />
                                            </button>
                                            <button
                                                onClick={() => setDeleteTarget(villa)}
                                                className={deleteIconBtn}
                                                title="Hapus villa"
                                                aria-label="Hapus villa"
                                            >
                                                <TrashIcon className="h-4 w-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modal konfirmasi hapus */}
            {deleteTarget && (
                <div className="modal modal-open">
                    <div className="modal-box rounded-2xl">
                        <h3 className="text-lg font-bold text-[#1a2b3c]">Hapus Villa</h3>
                        <p className="py-4 text-[#556]">
                            Villa <b>{deleteTarget.name}</b> akan dihapus permanen.
                            Lanjutkan?
                        </p>
                        <div className="flex justify-end gap-2.5">
                            <button
                                className={ghostBtn}
                                onClick={() => setDeleteTarget(null)}
                                disabled={deleting}
                            >
                                Batal
                            </button>
                            <button
                                className="cursor-pointer rounded-lg bg-[#e74c3c] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 ease-[ease] hover:bg-[#c0392b] disabled:cursor-not-allowed disabled:opacity-60"
                                onClick={handleDelete}
                                disabled={deleting}
                            >
                                {deleting ? (
                                    <span className="loading loading-spinner loading-sm"></span>
                                ) : (
                                    "Hapus"
                                )}
                            </button>
                        </div>
                    </div>
                    <div
                        className="modal-backdrop"
                        onClick={() => !deleting && setDeleteTarget(null)}
                    ></div>
                </div>
            )}

            {/* Notifikasi */}
            {toast && (
                <div className="toast toast-end z-[100]">
                    <div
                        className={`rounded-lg px-4 py-3 text-sm font-medium text-white shadow-lg ${
                            toast.type === "success" ? "bg-[#2ecc71]" : "bg-[#e74c3c]"
                        }`}
                    >
                        {toast.message}
                    </div>
                </div>
            )}
        </div>
    );
};

export default VillaControl;
