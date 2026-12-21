import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
    addDoc,
    collection,
    doc,
    getDoc,
    updateDoc,
} from "firebase/firestore";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { db, storage } from "../../config/firebase";
import { HomeModernIcon, TrashIcon } from "@heroicons/react/24/outline";
import AdminPageHeader from "../components/AdminPageHeader";

const EMPTY_FORM = {
    name: "",
    location: "",
    price_per_night: "",
    capacity: "",
    amenities: "",
    description: "",
};

const fieldClass =
    "w-full rounded-lg border-[1.5px] border-[#dde4ea] px-3.5 py-2.5 text-[0.95rem] text-[#333] transition-[border-color,box-shadow] duration-200 ease-[ease] focus:border-brand focus:outline-none focus:shadow-[0_0_0_3px_rgba(41,128,185,0.12)]";
const labelClass =
    "mb-1.5 block text-[0.78rem] font-semibold uppercase tracking-[0.04em] text-[#8a97a3]";
const primaryBtn =
    "inline-flex cursor-pointer items-center gap-2 rounded-lg bg-brand px-6 py-2.5 text-sm font-semibold text-white shadow-[0_4px_14px_rgba(41,128,185,0.35)] transition-all duration-200 ease-[ease] hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-[0_8px_20px_rgba(41,128,185,0.45)] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0";
const ghostBtn =
    "cursor-pointer rounded-lg border-[1.5px] border-[#dde4ea] px-6 py-2.5 text-sm font-semibold text-[#556] transition-colors duration-200 ease-[ease] hover:border-[#c7d1d9] hover:bg-[#f6fafd] disabled:cursor-not-allowed disabled:opacity-60";

const AddVilla = () => {
    const { id } = useParams();
    const isEditMode = Boolean(id);
    const navigate = useNavigate();

    const [form, setForm] = useState(EMPTY_FORM);
    const [existingImages, setExistingImages] = useState([]);
    const [newImages, setNewImages] = useState([]);
    const [loading, setLoading] = useState(isEditMode);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!isEditMode) return;

        const fetchVilla = async () => {
            try {
                const snapshot = await getDoc(doc(db, "villas", id));
                if (!snapshot.exists()) {
                    setError("Villa tidak ditemukan.");
                    return;
                }
                const villa = snapshot.data();
                setForm({
                    name: villa.name || "",
                    location: villa.location || "",
                    price_per_night:
                        villa.price_per_night === undefined ||
                        villa.price_per_night === null
                            ? ""
                            : String(villa.price_per_night),
                    capacity:
                        villa.capacity === undefined || villa.capacity === null
                            ? ""
                            : String(villa.capacity),
                    amenities: Array.isArray(villa.amenities)
                        ? villa.amenities.join(", ")
                        : villa.amenities || "",
                    description: villa.description || "",
                });
                setExistingImages(villa.images || []);
            } catch (fetchError) {
                console.error("Error fetching villa: ", fetchError);
                setError("Gagal memuat data villa.");
            } finally {
                setLoading(false);
            }
        };

        fetchVilla();
    }, [id, isEditMode]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleImageChange = (e) => {
        setNewImages([...e.target.files]);
    };

    const removeExistingImage = (index) => {
        setExistingImages((prev) => prev.filter((_, i) => i !== index));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!form.name.trim() || !form.location.trim()) {
            setError("Nama villa dan lokasi wajib diisi.");
            return;
        }
        if (!form.price_per_night || Number(form.price_per_night) <= 0) {
            setError("Harga per malam harus lebih dari 0.");
            return;
        }
        if (!form.capacity || Number(form.capacity) <= 0) {
            setError("Kapasitas harus lebih dari 0.");
            return;
        }
        if (!isEditMode && newImages.length === 0) {
            setError("Unggah minimal satu gambar villa.");
            return;
        }

        setSaving(true);
        try {
            // Gambar baru diunggah dan ditambahkan ke gambar lama (kalau ada),
            // supaya mengedit villa tidak menghapus foto yang sudah ada.
            const uploadedUrls = await Promise.all(
                newImages.map(async (image) => {
                    const storageRef = ref(storage, `villas/${Date.now()}_${image.name}`);
                    await uploadBytes(storageRef, image);
                    return getDownloadURL(storageRef);
                }),
            );

            const payload = {
                name: form.name.trim(),
                location: form.location.trim(),
                price_per_night: parseFloat(form.price_per_night),
                capacity: parseInt(form.capacity, 10),
                amenities: form.amenities
                    .split(",")
                    .map((a) => a.trim())
                    .filter(Boolean),
                description: form.description.trim(),
                images: [...existingImages, ...uploadedUrls],
            };

            if (isEditMode) {
                await updateDoc(doc(db, "villas", id), payload);
            } else {
                await addDoc(collection(db, "villas"), payload);
            }

            navigate("/admin/villas", {
                state: {
                    toast: {
                        type: "success",
                        message: isEditMode
                            ? "Villa berhasil diperbarui."
                            : "Villa berhasil ditambahkan.",
                    },
                },
            });
        } catch (submitError) {
            console.error("Error saving villa: ", submitError);
            setError("Terjadi kesalahan saat menyimpan. Silakan coba lagi.");
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center py-16">
                <span className="loading loading-spinner loading-lg text-brand"></span>
            </div>
        );
    }

    return (
        <div className="font-segoe">
            <AdminPageHeader
                icon={HomeModernIcon}
                title={isEditMode ? "Ubah Villa" : "Tambah Villa"}
                subtitle={
                    isEditMode
                        ? "Perbarui detail unit villa yang sudah ada"
                        : "Lengkapi detail untuk menambahkan unit villa baru"
                }
            />

            <form
                onSubmit={handleSubmit}
                className="max-w-2xl animate-dash-fade-up-panel rounded-2xl bg-white p-6 shadow-[0_4px_16px_rgba(20,40,60,0.06)] sm:p-7"
            >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <label className="block">
                        <span className={labelClass}>Nama Villa</span>
                        <input
                            type="text"
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            required
                            className={fieldClass}
                        />
                    </label>
                    <label className="block">
                        <span className={labelClass}>Lokasi</span>
                        <input
                            type="text"
                            name="location"
                            value={form.location}
                            onChange={handleChange}
                            required
                            className={fieldClass}
                        />
                    </label>
                    <label className="block">
                        <span className={labelClass}>Harga per Malam</span>
                        <input
                            type="number"
                            name="price_per_night"
                            min="0"
                            value={form.price_per_night}
                            onChange={handleChange}
                            required
                            className={fieldClass}
                        />
                    </label>
                    <label className="block">
                        <span className={labelClass}>Kapasitas (Jumlah Tamu)</span>
                        <input
                            type="number"
                            name="capacity"
                            min="0"
                            value={form.capacity}
                            onChange={handleChange}
                            required
                            className={fieldClass}
                        />
                    </label>
                </div>

                <label className="mt-4 block">
                    <span className={labelClass}>Fasilitas (pisahkan dengan koma)</span>
                    <input
                        type="text"
                        name="amenities"
                        value={form.amenities}
                        onChange={handleChange}
                        placeholder="Kolam renang, WiFi, AC"
                        required
                        className={fieldClass}
                    />
                </label>

                <label className="mt-4 block">
                    <span className={labelClass}>Deskripsi</span>
                    <textarea
                        name="description"
                        rows="3"
                        value={form.description}
                        onChange={handleChange}
                        required
                        className={`${fieldClass} resize-y`}
                    ></textarea>
                </label>

                <label className="mt-4 block">
          <span className={labelClass}>
            Gambar Villa{" "}
              {isEditMode && (
                  <span className="normal-case text-[#b3bdc6]">
                (kosongkan jika tidak ingin menambah gambar baru)
              </span>
              )}
          </span>
                    <input
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={handleImageChange}
                        className="file-input file-input-bordered w-full rounded-lg"
                    />
                </label>

                {isEditMode && existingImages.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2.5">
                        {existingImages.map((image, index) => (
                            <div key={image} className="relative">
                                <img
                                    src={image}
                                    alt={`Gambar ${index + 1}`}
                                    className="h-16 w-20 rounded-lg object-cover shadow-[0_2px_6px_rgba(0,0,0,0.12)]"
                                />
                                <button
                                    type="button"
                                    onClick={() => removeExistingImage(index)}
                                    className="absolute -right-2 -top-2 flex h-5 w-5 cursor-pointer items-center justify-center rounded-full bg-[#e74c3c] text-white shadow-[0_2px_6px_rgba(0,0,0,0.25)] transition-colors duration-200 ease-[ease] hover:bg-[#c0392b]"
                                    title="Hapus gambar ini"
                                    aria-label="Hapus gambar ini"
                                >
                                    <TrashIcon className="h-3 w-3" />
                                </button>
                            </div>
                        ))}
                    </div>
                )}

                {error && (
                    <div className="mt-4 rounded-lg bg-[#fdecea] px-3 py-2.5 text-[0.88rem] text-[#d64545]">
                        {error}
                    </div>
                )}

                <div className="mt-6 flex gap-2.5">
                    <button
                        type="button"
                        className={ghostBtn}
                        onClick={() => navigate("/admin/villas")}
                        disabled={saving}
                    >
                        Batal
                    </button>
                    <button type="submit" className={primaryBtn} disabled={saving}>
                        {saving ? (
                            <span className="loading loading-spinner loading-sm"></span>
                        ) : isEditMode ? (
                            "Simpan Perubahan"
                        ) : (
                            "Tambah Villa"
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default AddVilla;
