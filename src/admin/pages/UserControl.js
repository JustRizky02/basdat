import { collection, doc, getDocs, updateDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import { db } from "../../config/firebase";
import { UserIcon } from "@heroicons/react/24/outline";
import AdminPageHeader from "../components/AdminPageHeader";

const ROLES = ["user", "admin"];

const AVATAR_COLORS = [
    "bg-[#eaf4fb] text-brand",
    "bg-[#fdf1dc] text-[#b8790b]",
    "bg-[#e3f8ec] text-[#1e8f5f]",
    "bg-[#f4eafb] text-[#8e44ad]",
];

const getInitials = (name) => {
    if (!name) return "?";
    const parts = name.trim().split(/\s+/);
    const initials = parts.length > 1 ? parts[0][0] + parts[1][0] : parts[0][0];
    return initials.toUpperCase();
};

const UserControl = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [savingId, setSavingId] = useState(null);
    const [toast, setToast] = useState(null);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const querySnapshot = await getDocs(collection(db, "users"));
                const usersData = querySnapshot.docs.map((docSnap) => ({
                    id: docSnap.id,
                    ...docSnap.data(),
                }));
                setUsers(usersData);
            } catch (error) {
                console.error("Error fetching users:", error);
                setToast({ type: "error", message: "Gagal memuat data pengguna." });
            } finally {
                setLoading(false);
            }
        };

        fetchUsers();
        // Catatan: dependency array [] ditambahkan di sini. Sebelumnya kosong
        // (tanpa array sama sekali), sehingga effect ini berjalan ulang setiap
        // render dan memicu fetch berulang-ulang.
    }, []);

    useEffect(() => {
        if (!toast) return undefined;
        const timer = setTimeout(() => setToast(null), 3000);
        return () => clearTimeout(timer);
    }, [toast]);

    const handleRoleChange = async (userId, newRole) => {
        const previousUsers = users;
        // Optimistic update supaya dropdown terasa responsif, dikembalikan
        // lagi kalau ternyata gagal disimpan ke Firestore.
        setUsers((prev) =>
            prev.map((u) => (u.id === userId ? { ...u, role: newRole } : u)),
        );
        setSavingId(userId);
        try {
            await updateDoc(doc(db, "users", userId), { role: newRole });
            setToast({ type: "success", message: "Role pengguna berhasil diubah." });
        } catch (error) {
            console.error("Error updating role:", error);
            setUsers(previousUsers);
            setToast({ type: "error", message: "Gagal mengubah role pengguna." });
        } finally {
            setSavingId(null);
        }
    };

    return (
        <div className="font-segoe">
            <AdminPageHeader
                icon={UserIcon}
                title="Daftar Pengguna"
                subtitle="Kelola role akses seluruh pengguna StayCationer"
            />

            <div className="overflow-hidden rounded-2xl bg-white shadow-[0_4px_16px_rgba(20,40,60,0.06)]">
                <div className="overflow-x-auto">
                    <table className="table w-full">
                        <thead>
                        <tr className="border-b border-[#eef1f4] bg-[#f8fafb] text-[0.76rem] uppercase tracking-wide text-[#8a97a3]">
                            <th className="text-center">#</th>
                            <th className="text-left">Nama</th>
                            <th className="text-center">Email</th>
                            <th className="text-center">Telepon</th>
                            <th className="text-center">Role</th>
                        </tr>
                        </thead>
                        <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan={5} className="py-14 text-center">
                                    <span className="loading loading-spinner loading-md text-brand"></span>
                                </td>
                            </tr>
                        ) : users.length === 0 ? (
                            <tr>
                                <td colSpan={5} className="py-14 text-center text-[#9aa5ae]">
                                    Belum ada data pengguna.
                                </td>
                            </tr>
                        ) : (
                            users.map((user, index) => (
                                <tr
                                    key={user.id}
                                    className="animate-dash-fade-up-item border-b border-[#f3f5f7] transition-colors duration-150 ease-[ease] last:border-b-0 hover:bg-[#f8fafb]"
                                    style={{ animationDelay: `${Math.min(index, 8) * 0.05}s` }}
                                >
                                    <td className="text-center text-[#8a97a3]">{index + 1}</td>
                                    <td>
                                        <div className="flex items-center gap-3">
                                            <div
                                                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[0.8rem] font-bold ${
                                                    AVATAR_COLORS[index % AVATAR_COLORS.length]
                                                }`}
                                            >
                                                {getInitials(user.name)}
                                            </div>
                                            <span className="font-medium text-[#1a2b3c]">
                          {user.name}
                        </span>
                                        </div>
                                    </td>
                                    <td className="text-center text-[#556]">{user.email}</td>
                                    <td className="text-center text-[#556]">{user.phone}</td>
                                    <td className="text-center">
                                        <div className="inline-flex items-center gap-2">
                                            <select
                                                className="select select-bordered select-sm rounded-lg"
                                                value={user.role || "user"}
                                                onChange={(e) =>
                                                    handleRoleChange(user.id, e.target.value)
                                                }
                                                disabled={savingId === user.id}
                                            >
                                                {ROLES.map((role) => (
                                                    <option key={role} value={role}>
                                                        {role}
                                                    </option>
                                                ))}
                                            </select>
                                            {savingId === user.id && (
                                                <span className="loading loading-spinner loading-xs text-brand"></span>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                        </tbody>
                    </table>
                </div>
            </div>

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

export default UserControl;
