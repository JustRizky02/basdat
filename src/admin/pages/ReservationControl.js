import { useState, useEffect } from "react";
import {
    addDoc,
    collection,
    deleteDoc,
    doc,
    getDocs,
    updateDoc,
} from "firebase/firestore";
import { db } from "../../config/firebase";
import {
    ClipboardDocumentListIcon,
    PencilSquareIcon,
    PlusIcon,
    TrashIcon,
} from "@heroicons/react/24/outline";
import AdminPageHeader from "../components/AdminPageHeader";

const STATUSES = ["Pending", "Confirmed", "Cancelled"];

const STATUS_STYLES = {
    Pending: "bg-[#fdf1dc] text-[#b8790b]",
    Confirmed: "bg-[#e3f8ec] text-[#1e8f5f]",
    Cancelled: "bg-[#fdecea] text-[#c0392b]",
};

const EMPTY_FORM = {
    userName: "",
    villaName: "",
    checkinDate: "",
    checkoutDate: "",
    price: "",
    status: "Pending",
    notes: "",
};

const fieldClass =
    "w-full rounded-lg border-[1.5px] border-[#dde4ea] px-3.5 py-2.5 text-[0.9rem] text-[#333] transition-[border-color,box-shadow] duration-200 ease-[ease] focus:border-brand focus:outline-none focus:shadow-[0_0_0_3px_rgba(41,128,185,0.12)]";
const labelClass =
    "mb-1.5 block text-[0.78rem] font-semibold uppercase tracking-[0.04em] text-[#8a97a3]";
const primaryBtn =
    "inline-flex cursor-pointer items-center gap-2 rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white shadow-[0_4px_14px_rgba(41,128,185,0.35)] transition-all duration-200 ease-[ease] hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-[0_8px_20px_rgba(41,128,185,0.45)] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0";
const ghostBtn =
    "cursor-pointer rounded-lg border-[1.5px] border-[#dde4ea] px-5 py-2.5 text-sm font-semibold text-[#556] transition-colors duration-200 ease-[ease] hover:border-[#c7d1d9] hover:bg-[#f6fafd] disabled:cursor-not-allowed disabled:opacity-60";
const iconBtnBase =
    "flex h-8 w-8 items-center justify-center rounded-lg transition-colors duration-200 ease-[ease]";
const editIconBtn = `${iconBtnBase} bg-[#eaf4fb] text-brand hover:bg-brand hover:text-white`;
const deleteIconBtn = `${iconBtnBase} bg-[#fdecea] text-[#d64545] hover:bg-[#e74c3c] hover:text-white`;

// Tanggal bisa berupa string "yyyy-mm-dd" atau Firestore Timestamp.
const toInputDate = (value) => {
    if (!value) return "";
    if (typeof value.toDate === "function") {
        return value.toDate().toISOString().slice(0, 10);
    }
    if (typeof value === "string") return value.slice(0, 10);
    const parsed = new Date(value);
    return Number.isNaN(parsed.getTime()) ? "" : parsed.toISOString().slice(0, 10);
};

const formatDate = (value) => {
    const iso = toInputDate(value);
    if (!iso) return "-";
    const [y, m, d] = iso.split("-").map(Number);
    return new Date(y, m - 1, d).toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
};

const formatPrice = (value) =>
    new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
    }).format(Number(value) || 0);

const createdAtMillis = (reservation) => {
    const value = reservation.createdAt;
    if (!value) return 0;
    if (typeof value.toMillis === "function") return value.toMillis();
    const parsed = new Date(value).getTime();
    return Number.isNaN(parsed) ? 0 : parsed;
};

const ReservationControl = () => {
    const [reservations, setReservations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [formOpen, setFormOpen] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [form, setForm] = useState(EMPTY_FORM);
    const [formError, setFormError] = useState("");
    const [saving, setSaving] = useState(false);
    const [deleteTarget, setDeleteTarget] = useState(null);
    const [deleting, setDeleting] = useState(false);
    const [toast, setToast] = useState(null);

    const fetchReservations = async () => {
        try {
            const querySnapshot = await getDocs(collection(db, "reservations"));
            const data = querySnapshot.docs
                .map((d) => ({ id: d.id, ...d.data() }))
                .sort((a, b) => createdAtMillis(b) - createdAtMillis(a));
            setReservations(data);
        } catch (error) {
            console.error("Error fetching reservations: ", error);
            setToast({ type: "error", message: "Gagal memuat data reservasi." });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchReservations();
    }, []);

    useEffect(() => {
        if (!toast) return undefined;
        const timer = setTimeout(() => setToast(null), 3000);
        return () => clearTimeout(timer);
    }, [toast]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const openCreate = () => {
        setEditingId(null);
        setForm(EMPTY_FORM);
        setFormError("");
        setFormOpen(true);
    };

    const openEdit = (reservation) => {
        setEditingId(reservation.id);
        setForm({
            userName: reservation.userName || "",
            villaName: reservation.villaName || "",
            checkinDate: toInputDate(reservation.checkinDate),
            checkoutDate: toInputDate(reservation.checkoutDate),
            price:
                reservation.price === undefined || reservation.price === null
                    ? ""
                    : String(reservation.price),
            status: reservation.status || "Pending",
            notes: reservation.notes || "",
        });
        setFormError("");
        setFormOpen(true);
    };

    const closeForm = () => {
        if (saving) return;
        setFormOpen(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setFormError("");

        if (!form.userName.trim() || !form.villaName.trim()) {
            setFormError("Nama user dan nama villa wajib diisi.");
            return;
        }
        if (!form.checkinDate || !form.checkoutDate) {
            setFormError("Tanggal check-in dan check-out wajib diisi.");
            return;
        }
        if (form.checkoutDate <= form.checkinDate) {
            setFormError("Tanggal check-out harus setelah check-in.");
            return;
        }

        const payload = {
            userName: form.userName.trim(),
            villaName: form.villaName.trim(),
            checkinDate: form.checkinDate,
            checkoutDate: form.checkoutDate,
            price: Number(form.price) || 0,
            status: form.status,
            notes: form.notes.trim(),
        };

        setSaving(true);
        try {
            if (editingId) {
                await updateDoc(doc(db, "reservations", editingId), payload);
                setToast({ type: "success", message: "Reservasi berhasil diperbarui." });
            } else {
                await addDoc(collection(db, "reservations"), {
                    ...payload,
                    createdAt: new Date(),
                });
                setToast({ type: "success", message: "Reservasi berhasil ditambahkan." });
            }
            setFormOpen(false);
            await fetchReservations();
        } catch (error) {
            console.error("Error saving reservation: ", error);
            setFormError("Terjadi kesalahan saat menyimpan. Silakan coba lagi.");
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async () => {
        if (!deleteTarget) return;
        setDeleting(true);
        try {
            await deleteDoc(doc(db, "reservations", deleteTarget.id));
            setReservations((prev) => prev.filter((r) => r.id !== deleteTarget.id));
            setToast({ type: "success", message: "Reservasi berhasil dihapus." });
            setDeleteTarget(null);
        } catch (error) {
            console.error("Error deleting reservation: ", error);
            setToast({ type: "error", message: "Gagal menghapus reservasi." });
        } finally {
            setDeleting(false);
        }
    };

    return (
        <div className="font-segoe">
            <AdminPageHeader
                icon={ClipboardDocumentListIcon}
                title="Daftar Reservasi"
                subtitle="Kelola seluruh reservasi villa StayCationer"
            >
                <button onClick={openCreate} className={primaryBtn}>
                    <PlusIcon className="h-4 w-4" />
                    Tambah Reservasi
                </button>
            </AdminPageHeader>

            <div className="overflow-hidden rounded-2xl bg-white shadow-[0_4px_16px_rgba(20,40,60,0.06)]">
                <div className="overflow-x-auto">
                    <table className="table w-full">
                        <thead>
                        <tr className="border-b border-[#eef1f4] bg-[#f8fafb] text-[0.76rem] uppercase tracking-wide text-[#8a97a3]">
                            <th className="text-center">No</th>
                            <th className="text-center">Nama User</th>
                            <th className="text-center">Nama Villa</th>
                            <th className="text-center">Check-In</th>
                            <th className="text-center">Check-Out</th>
                            <th className="text-center">Harga</th>
                            <th className="text-center">Status</th>
                            <th className="text-center">Aksi</th>
                        </tr>
                        </thead>
                        <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan={8} className="py-14 text-center">
                                    <span className="loading loading-spinner loading-md text-brand"></span>
                                </td>
                            </tr>
                        ) : reservations.length === 0 ? (
                            <tr>
                                <td colSpan={8} className="py-14 text-center text-[#9aa5ae]">
                                    Belum ada data reservasi.
                                </td>
                            </tr>
                        ) : (
                            reservations.map((reservation, index) => (
                                <tr
                                    key={reservation.id}
                                    className="animate-dash-fade-up-item border-b border-[#f3f5f7] transition-colors duration-150 ease-[ease] last:border-b-0 hover:bg-[#f8fafb]"
                                    style={{ animationDelay: `${Math.min(index, 8) * 0.05}s` }}
                                >
                                    <td className="text-center text-[#8a97a3]">{index + 1}</td>
                                    <td className="text-center font-medium text-[#1a2b3c]">
                                        {reservation.userName}
                                    </td>
                                    <td className="text-center text-[#556]">
                                        {reservation.villaName}
                                    </td>
                                    <td className="text-center text-[#556]">
                                        {formatDate(reservation.checkinDate)}
                                    </td>
                                    <td className="text-center text-[#556]">
                                        {formatDate(reservation.checkoutDate)}
                                    </td>
                                    <td className="text-center font-semibold text-[#1a2b3c]">
                                        {formatPrice(reservation.price)}
                                    </td>
                                    <td className="text-center">
                      <span
                          className={`rounded-full px-3 py-[5px] text-[0.78rem] font-bold ${
                              STATUS_STYLES[reservation.status] ||
                              STATUS_STYLES.Pending
                          }`}
                      >
                        {reservation.status}
                      </span>
                                    </td>
                                    <td className="text-center">
                                        <div className="flex justify-center gap-2">
                                            <button
                                                onClick={() => openEdit(reservation)}
                                                className={editIconBtn}
                                                title="Ubah reservasi"
                                                aria-label="Ubah reservasi"
                                            >
                                                <PencilSquareIcon className="h-4 w-4" />
                                            </button>
                                            <button
                                                onClick={() => setDeleteTarget(reservation)}
                                                className={deleteIconBtn}
                                                title="Hapus reservasi"
                                                aria-label="Hapus reservasi"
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

            {/* Modal tambah / ubah */}
            {formOpen && (
                <div className="modal modal-open">
                    <div className="modal-box max-w-xl rounded-2xl">
                        <h3 className="mb-4 text-xl font-bold text-[#1a2b3c]">
                            {editingId ? "Ubah Reservasi" : "Tambah Reservasi"}
                        </h3>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <label className="block">
                                    <span className={labelClass}>Nama User</span>
                                    <input
                                        type="text"
                                        name="userName"
                                        value={form.userName}
                                        onChange={handleChange}
                                        placeholder="Nama pemesan"
                                        className={fieldClass}
                                        required
                                    />
                                </label>
                                <label className="block">
                                    <span className={labelClass}>Nama Villa</span>
                                    <input
                                        type="text"
                                        name="villaName"
                                        value={form.villaName}
                                        onChange={handleChange}
                                        placeholder="Nama villa"
                                        className={fieldClass}
                                        required
                                    />
                                </label>
                                <label className="block">
                                    <span className={labelClass}>Check-In</span>
                                    <input
                                        type="date"
                                        name="checkinDate"
                                        value={form.checkinDate}
                                        onChange={handleChange}
                                        className={fieldClass}
                                        required
                                    />
                                </label>
                                <label className="block">
                                    <span className={labelClass}>Check-Out</span>
                                    <input
                                        type="date"
                                        name="checkoutDate"
                                        value={form.checkoutDate}
                                        min={form.checkinDate || undefined}
                                        onChange={handleChange}
                                        className={fieldClass}
                                        required
                                    />
                                </label>
                                <label className="block">
                                    <span className={labelClass}>Harga (Rp)</span>
                                    <input
                                        type="number"
                                        name="price"
                                        min="0"
                                        value={form.price}
                                        onChange={handleChange}
                                        placeholder="0"
                                        className={fieldClass}
                                    />
                                </label>
                                <label className="block">
                                    <span className={labelClass}>Status</span>
                                    <select
                                        name="status"
                                        value={form.status}
                                        onChange={handleChange}
                                        className={fieldClass}
                                    >
                                        {STATUSES.map((status) => (
                                            <option key={status} value={status}>
                                                {status}
                                            </option>
                                        ))}
                                    </select>
                                </label>
                            </div>
                            <label className="block">
                                <span className={labelClass}>Catatan</span>
                                <textarea
                                    name="notes"
                                    rows="3"
                                    value={form.notes}
                                    onChange={handleChange}
                                    placeholder="Catatan tambahan (opsional)"
                                    className={`${fieldClass} resize-y`}
                                ></textarea>
                            </label>

                            {formError && (
                                <div className="rounded-lg bg-[#fdecea] px-3 py-2.5 text-[0.88rem] text-[#d64545]">
                                    {formError}
                                </div>
                            )}

                            <div className="flex justify-end gap-2.5 pt-1">
                                <button
                                    type="button"
                                    className={ghostBtn}
                                    onClick={closeForm}
                                    disabled={saving}
                                >
                                    Batal
                                </button>
                                <button type="submit" className={primaryBtn} disabled={saving}>
                                    {saving ? (
                                        <span className="loading loading-spinner loading-sm"></span>
                                    ) : editingId ? (
                                        "Simpan Perubahan"
                                    ) : (
                                        "Tambah"
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>
                    <div className="modal-backdrop" onClick={closeForm}></div>
                </div>
            )}

            {/* Modal konfirmasi hapus */}
            {deleteTarget && (
                <div className="modal modal-open">
                    <div className="modal-box rounded-2xl">
                        <h3 className="text-lg font-bold text-[#1a2b3c]">
                            Hapus Reservasi
                        </h3>
                        <p className="py-4 text-[#556]">
                            Reservasi <b>{deleteTarget.userName}</b> di{" "}
                            <b>{deleteTarget.villaName}</b> akan dihapus permanen.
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

export default ReservationControl;
