import React, { useEffect, useState } from "react";
import { db } from "../../config/firebase";
import Footer from "../footer/footer";
import Navbar from "../navbar/navbar";
import { useAuth } from "../../context/authContext";
import { addDoc, collection, doc, getDoc } from "firebase/firestore";
import { useNavigate, useParams } from "react-router-dom";

/* ---------- Helper tanggal & harga ---------- */

const MONTHS = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];
const WEEKDAYS = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];
const TINT = "rgba(41,128,185,0.12)"; // warna soft untuk rentang tanggal

// Format lokal "YYYY-MM-DD" (hindari masalah timezone)
const toISO = (d) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
        d.getDate(),
    ).padStart(2, "0")}`;

const parseISO = (s) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
};

const formatDate = (s) =>
    parseISO(s).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

// 5000000 -> "Rp 5.000.000"
const formatRupiah = (n) => `Rp ${Number(n || 0).toLocaleString("id-ID")}`;

/* ---------- Kalender rentang (satu kalender untuk check-in & check-out) ---------- */

const RangeCalendar = ({ checkin, checkout, onChange }) => {
  const todayISO = toISO(new Date());
  const initial = checkin ? parseISO(checkin) : new Date();
  const [view, setView] = useState(
      new Date(initial.getFullYear(), initial.getMonth(), 1),
  );
  const [hover, setHover] = useState("");

  const year = view.getFullYear();
  const month = view.getMonth();
  const offset = (new Date(year, month, 1).getDay() + 6) % 7; // minggu mulai Senin
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = [
    ...Array(offset).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const now = new Date();
  const currentMonthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const canGoPrev = view > currentMonthStart;

  const previewEnd =
      !checkout && checkin && hover && hover > checkin ? hover : "";
  const rangeEnd = checkout || previewEnd;

  const handleSelect = (iso) => {
    if (!checkin || (checkin && checkout)) {
      onChange(iso, "");
    } else if (iso <= checkin) {
      onChange(iso, "");
    } else {
      onChange(checkin, iso);
    }
  };

  const navBtn =
      "flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#555] transition-colors duration-200 ease-[ease] hover:bg-[rgba(41,128,185,0.12)] hover:text-brand disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-[#555]";

  return (
      <div
          className="rounded-xl border border-[#e6edf2] bg-[#fbfdfe] p-3.5"
          onMouseLeave={() => setHover("")}
      >
        {/* Header bulan */}
        <div className="mb-2.5 flex items-center justify-between">
          <button
              type="button"
              className={navBtn}
              disabled={!canGoPrev}
              onClick={() => setView(new Date(year, month - 1, 1))}
              aria-label="Bulan sebelumnya"
          >
            <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
              <path
                  d="M12.5 4.5 7 10l5.5 5.5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
              />
            </svg>
          </button>
          <span className="text-[0.95rem] font-semibold text-[#1a2b3c]">
          {MONTHS[month]} {year}
        </span>
          <button
              type="button"
              className={navBtn}
              onClick={() => setView(new Date(year, month + 1, 1))}
              aria-label="Bulan berikutnya"
          >
            <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
              <path
                  d="M7.5 4.5 13 10l-5.5 5.5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        {/* Nama hari */}
        <div className="mb-1 grid grid-cols-7">
          {WEEKDAYS.map((w) => (
              <div
                  key={w}
                  className="py-1 text-center text-[0.72rem] font-semibold uppercase tracking-[0.04em] text-[#9aa7b2]"
              >
                {w}
              </div>
          ))}
        </div>

        {/* Tanggal */}
        <div className="grid grid-cols-7">
          {cells.map((day, idx) => {
            if (day === null) {
              return <div key={`empty-${idx}`} className="h-10" />;
            }

            const iso = toISO(new Date(year, month, day));
            const col = idx % 7;
            const disabled = iso < todayISO;
            const isStart = iso === checkin;
            const isEnd = !!checkout && iso === checkout;
            const isPreviewEnd = !checkout && iso === previewEnd;
            const isMiddle =
                !!checkin && !!rangeEnd && iso > checkin && iso < rangeEnd;

            // Strip warna di belakang lingkaran start/end
            let stripStyle;
            if (checkin && rangeEnd) {
              if (isStart) {
                stripStyle = {
                  background: `linear-gradient(to right, transparent 50%, ${TINT} 50%)`,
                };
              } else if (iso === rangeEnd) {
                stripStyle = {
                  background: `linear-gradient(to left, transparent 50%, ${TINT} 50%)`,
                };
              }
            }

            const middleClass = isMiddle
                ? `bg-[rgba(41,128,185,0.12)] ${col === 0 ? "rounded-l-full" : ""} ${
                    col === 6 ? "rounded-r-full" : ""
                }`
                : "";

            let circleClass;
            if (isStart || isEnd) {
              circleClass =
                  "bg-brand font-semibold text-white shadow-[0_4px_10px_rgba(41,128,185,0.35)]";
            } else if (isPreviewEnd) {
              circleClass = "border-2 border-brand font-semibold text-brand";
            } else if (disabled) {
              circleClass = "cursor-not-allowed text-[#c9d1d8]";
            } else if (isMiddle) {
              circleClass =
                  "text-[#25597f] hover:bg-[rgba(41,128,185,0.2)]";
            } else if (iso === todayISO) {
              circleClass =
                  "font-semibold text-brand hover:bg-[rgba(41,128,185,0.1)]";
            } else {
              circleClass = "text-[#444] hover:bg-[rgba(41,128,185,0.1)]";
            }

            return (
                <div
                    key={iso}
                    className={`flex h-10 items-center justify-center ${middleClass}`}
                    style={stripStyle}
                >
                  <button
                      type="button"
                      disabled={disabled}
                      onClick={() => handleSelect(iso)}
                      onMouseEnter={() => setHover(iso)}
                      className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[0.88rem] transition-[background-color,transform,box-shadow] duration-150 ease-[ease] ${circleClass}`}
                  >
                    {day}
                  </button>
                </div>
            );
          })}
        </div>

        {/* Petunjuk & reset */}
        <div className="mt-2.5 flex items-center justify-between text-[0.8rem]">
        <span className="text-[#8a98a5]">
          {!checkin
              ? "Pilih tanggal check-in"
              : !checkout
                  ? "Sekarang pilih tanggal check-out"
                  : "Klik tanggal lain untuk mengubah"}
        </span>
          {checkin && (
              <button
                  type="button"
                  onClick={() => onChange("", "")}
                  className="cursor-pointer font-semibold text-brand transition-colors duration-200 ease-[ease] hover:text-brand-dark"
              >
                Reset
              </button>
          )}
        </div>
      </div>
  );
};

/* ---------- Halaman Detail Villa ---------- */

const DetailVilla = () => {
  const { id } = useParams();
  const [villa, setVilla] = useState(null);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [mainImage, setMainImage] = useState(""); // Gambar utama
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const [checkinDate, setCheckinDate] = useState("");
  const [checkoutDate, setCheckoutDate] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!loading) {
      if (!user) {
        navigate("/login");
      }
    }
  }, [loading, user, navigate]);

  const handleThumbnailClick = (imageSrc) => {
    setMainImage(imageSrc);
  };

  useEffect(() => {
    const fetchVilla = async () => {
      try {
        const villaDoc = await getDoc(doc(db, "villas", id));
        if (villaDoc.exists()) {
          const villaData = { id: villaDoc.id, ...villaDoc.data() };
          setVilla(villaData);
          setMainImage(villaData.images[0]); // Setel gambar utama dari gambar pertama
        } else {
          console.error("Villa tidak ditemukan");
        }
      } catch (error) {
        console.error("Error fetching villa: ", error);
      }
    };

    fetchVilla();
  }, [id]);

  if (!villa) {
    return (
        <div>
          <Navbar />
          <div className="flex min-h-[60vh] flex-col items-center justify-center gap-[14px] text-[#888]">
            <div className="h-[34px] w-[34px] animate-[spin_0.8s_linear_infinite] rounded-full border-[3px] border-[#e1edf7] border-t-brand" />
            <p>Memuat detail villa...</p>
          </div>
        </div>
    );
  }

  // Jumlah malam & total harga dihitung langsung dari tanggal yang dipilih
  const nights =
      checkinDate && checkoutDate
          ? Math.max(
              0,
              Math.round(
                  (parseISO(checkoutDate) - parseISO(checkinDate)) /
                  (1000 * 3600 * 24),
              ),
          )
          : 0;
  const price = nights * villa.price_per_night;
  const canSubmit = nights > 0 && !submitting;

  const handleRangeChange = (checkin, checkout) => {
    setCheckinDate(checkin);
    setCheckoutDate(checkout);
  };

  const handleReservationSubmit = async (e) => {
    e.preventDefault();
    if (!checkinDate || !checkoutDate) return;

    setSubmitting(true);
    try {
      await addDoc(collection(db, "reservations"), {
        userId: user.uid,
        userName: user.displayName,
        villaId: villa.id,
        villaName: villa.name,
        checkinDate,
        checkoutDate,
        price,
        notes,
        status: "Pending",
        createdAt: new Date(),
      });

      alert("Reservasi berhasil dibuat!");
      navigate("/");
    } catch (error) {
      console.error("Error creating reservation: ", error);
    } finally {
      setSubmitting(false);
    }
  };

  const fieldClass =
      "w-full rounded-lg border-[1.5px] border-[#dfe6ec] px-3 py-2.5 text-[0.95rem] transition-[border-color,box-shadow] duration-200 ease-[ease] focus:border-brand focus:outline-none focus:shadow-[0_0_0_3px_rgba(41,128,185,0.15)]";
  const labelClass = "mb-1.5 block text-[0.85rem] font-semibold text-[#444]";

  const activeChip = !checkinDate ? "in" : !checkoutDate ? "out" : "";
  const chipClass = (active) =>
      `flex-1 rounded-[10px] border-[1.5px] px-3 py-2 text-left transition-[border-color,box-shadow] duration-200 ease-[ease] ${
          active
              ? "border-brand shadow-[0_0_0_3px_rgba(41,128,185,0.12)]"
              : "border-[#e6edf2]"
      }`;

  return (
      <div>
        <Navbar />
        <div className="mx-auto w-full max-w-[1160px] px-6 pb-[60px] pt-7 max-[480px]:px-[14px] max-[480px]:pb-10 max-[480px]:pt-4">
          <div className="flex items-start gap-8 max-[900px]:flex-col">
            <div className="min-w-0 flex-[1_1_62%] animate-detail-fade-up max-[900px]:w-full max-[900px]:flex-none">
              <div className="w-full">
                {/* Gambar utama */}
                <img
                    src={mainImage}
                    alt="Villa"
                    className="block h-[420px] w-full rounded-[14px] object-cover shadow-[0_8px_24px_rgba(0,0,0,0.12)] max-[900px]:h-[300px]"
                />
                {/* Thumbnail */}
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {villa.images.map((image, index) => (
                      <img
                          key={index}
                          src={image}
                          alt={`Thumbnail ${index + 1}`}
                          className={`h-20 w-[calc(20%-8px)] cursor-pointer rounded-lg border-2 object-cover transition-[transform,border-color,opacity] duration-200 ease-[ease] hover:-translate-y-[3px] hover:opacity-100 max-[900px]:h-16 max-[480px]:w-[calc(25%-8px)] ${
                              image === mainImage
                                  ? "border-brand opacity-100"
                                  : "border-transparent opacity-80"
                          }`}
                          onClick={() => handleThumbnailClick(image)} // Event handler
                      />
                  ))}
                </div>
              </div>
              <div className="pt-6">
                <h3 className="mb-1.5 text-[1.6rem] text-[#1a2b3c]">{villa.name}</h3>
                <p className="mb-4 text-[0.9rem] text-[#888]">{villa.location}</p>
                <p className="leading-[1.7] text-[#444]">{villa.description}</p>
              </div>
            </div>

            {/* Sidebar reservasi */}
            <aside
                className="sticky top-[92px] flex-[1_1_34%] animate-detail-fade-up max-[900px]:static max-[900px]:w-full max-[900px]:flex-none"
                style={{ animationDelay: "0.1s" }}
            >
              <div className="flex flex-col gap-5 rounded-[14px] bg-white p-6 shadow-[0_8px_28px_rgba(0,0,0,0.1)]">
                <div className="flex items-baseline gap-1.5 border-b border-[#eef1f4] pb-4">
                <span className="text-2xl font-bold text-brand">
                  Rp {villa.price_per_night.toLocaleString("id-ID")}
                </span>
                  <span className="text-[0.9rem] text-[#888]">/ malam</span>
                </div>

                <div className="flex flex-col gap-[14px]">
                  <div className="text-left">
                    <h3 className="mb-1 text-[0.8rem] font-semibold uppercase tracking-[0.04em] text-[#999]">
                      Lokasi
                    </h3>
                    <p className="text-base text-[#333]">{villa.location}</p>
                  </div>
                  <div className="text-left">
                    <h3 className="mb-1 text-[0.8rem] font-semibold uppercase tracking-[0.04em] text-[#999]">
                      Kapasitas
                    </h3>
                    <p className="text-base text-[#333]">{villa.capacity} orang</p>
                  </div>
                </div>

                <div className="rounded-[10px] bg-[#f8fafb] p-[18px]">
                <span className="mb-2.5 block text-[0.95rem] font-bold text-[#333]">
                  Fasilitas
                </span>
                  <ul className="flex flex-col gap-2">
                    {villa.amenities.map((amenity, index) => (
                        <li
                            key={index}
                            className="rounded-lg bg-white px-3 py-[9px] text-[0.9rem] font-medium text-[#555] shadow-[0_1px_3px_rgba(0,0,0,0.06)] transition-[transform,box-shadow] duration-200 ease-[ease] hover:translate-x-[3px] hover:shadow-[0_4px_10px_rgba(0,0,0,0.1)]"
                        >
                          {amenity}
                        </li>
                    ))}
                  </ul>
                </div>

                <button
                    onClick={() => setIsPopupOpen(true)}
                    className="w-full cursor-pointer rounded-lg bg-brand px-5 py-[13px] text-base font-bold text-white transition-[background-color,transform] duration-200 ease-[ease] hover:-translate-y-px hover:bg-brand-dark active:translate-y-0"
                >
                  Reservasi
                </button>
              </div>
            </aside>
          </div>
        </div>

        {/* Popup */}
        {isPopupOpen && (
            <div className="fixed inset-0 z-[1500] flex animate-overlay-fade-in items-center justify-center bg-[rgba(10,20,30,0.55)] p-5">
              <div className="max-h-full w-full max-w-[440px] animate-popup-pop-in overflow-y-auto rounded-[18px] bg-white p-6 shadow-[0_20px_50px_rgba(0,0,0,0.25)]">
                <form onSubmit={handleReservationSubmit}>
                  {/* Header */}
                  <div className="mb-4 flex items-start justify-between">
                    <div className="text-left">
                      <h2 className="text-[1.35rem] font-bold text-[#1a2b3c]">
                        Reservasi Villa
                      </h2>
                      <p className="text-[0.85rem] text-[#8a98a5]">
                        Pilih tanggal menginap Anda
                      </p>
                    </div>
                    <button
                        type="button"
                        onClick={() => setIsPopupOpen(false)}
                        aria-label="Tutup"
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#8a98a5] transition-colors duration-200 ease-[ease] hover:bg-[#f1f3f5] hover:text-[#444]"
                    >
                      <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                        <path
                            d="m5 5 10 10M15 5 5 15"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                        />
                      </svg>
                    </button>
                  </div>

                  {/* Ringkasan villa */}
                  <div className="mb-4 rounded-xl bg-[#f4f8fb] p-3.5 text-left">
                    <p className="font-semibold text-[#1a2b3c]">{villa.name}</p>
                    <p className="mb-1.5 text-[0.82rem] text-[#8a98a5]">
                      {villa.location}
                    </p>
                    <p className="text-[0.9rem] text-[#444]">
                  <span className="font-bold text-brand">
                    {formatRupiah(villa.price_per_night)}
                  </span>{" "}
                      / malam
                    </p>
                  </div>

                  {/* Ringkasan tanggal terpilih */}
                  <div className="mb-3 flex gap-2.5">
                    <div className={chipClass(activeChip === "in")}>
                  <span className="block text-[0.72rem] font-semibold uppercase tracking-[0.04em] text-[#9aa7b2]">
                    Check-in
                  </span>
                      <span
                          className={`text-[0.92rem] font-semibold ${
                              checkinDate ? "text-[#1a2b3c]" : "text-[#b6c0c9]"
                          }`}
                      >
                    {checkinDate ? formatDate(checkinDate) : "Pilih tanggal"}
                  </span>
                    </div>
                    <div className={chipClass(activeChip === "out")}>
                  <span className="block text-[0.72rem] font-semibold uppercase tracking-[0.04em] text-[#9aa7b2]">
                    Check-out
                  </span>
                      <span
                          className={`text-[0.92rem] font-semibold ${
                              checkoutDate ? "text-[#1a2b3c]" : "text-[#b6c0c9]"
                          }`}
                      >
                    {checkoutDate ? formatDate(checkoutDate) : "Pilih tanggal"}
                  </span>
                    </div>
                  </div>

                  {/* Kalender tunggal */}
                  <div className="mb-4">
                    <RangeCalendar
                        checkin={checkinDate}
                        checkout={checkoutDate}
                        onChange={handleRangeChange}
                    />
                  </div>

                  {/* Catatan */}
                  <div className="mb-4 text-left">
                    <label className={labelClass} htmlFor="notes">
                      Catatan (Opsional)
                    </label>
                    <textarea
                        id="notes"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Permintaan atau catatan tambahan"
                        className={`${fieldClass} min-h-[70px] resize-y`}
                    ></textarea>
                  </div>

                  {/* Total harga */}
                  <div className="rounded-xl border border-[#d6e8f5] bg-[linear-gradient(135deg,#eaf4fb_0%,#f7fbfe_100%)] p-4 text-left">
                    <div className="mb-1 flex items-center justify-between text-[0.85rem] text-[#5d7283]">
                  <span>
                    {nights > 0
                        ? `${formatRupiah(villa.price_per_night)} × ${nights} malam`
                        : "Pilih tanggal untuk melihat total"}
                  </span>
                      {nights > 0 && (
                          <span className="rounded-full bg-white px-2.5 py-0.5 text-[0.75rem] font-semibold text-brand shadow-[0_1px_3px_rgba(0,0,0,0.06)]">
                      {nights} malam
                    </span>
                      )}
                    </div>
                    <div className="flex items-baseline justify-between">
                  <span className="text-[0.9rem] font-semibold text-[#444]">
                    Total Harga
                  </span>
                      <span
                          key={price}
                          className={`animate-detail-fade-up text-[1.7rem] font-extrabold tracking-[-0.01em] ${
                              nights > 0 ? "text-brand" : "text-[#b6c0c9]"
                          }`}
                      >
                    {formatRupiah(price)}
                  </span>
                    </div>
                  </div>

                  {/* Tombol */}
                  <div className="mt-5 flex gap-2.5">
                    <button
                        className="flex-1 cursor-pointer rounded-lg bg-[#f1f3f5] px-5 py-[12px] font-semibold text-[#444] transition-colors duration-200 ease-[ease] hover:bg-[#e5e8eb]"
                        type="button"
                        onClick={() => setIsPopupOpen(false)}
                    >
                      Tutup
                    </button>
                    <button
                        className="flex-[1.4] cursor-pointer rounded-lg bg-brand px-5 py-[12px] font-semibold text-white transition-[background-color,transform] duration-200 ease-[ease] hover:bg-brand-dark active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
                        type="submit"
                        disabled={!canSubmit}
                    >
                      {submitting ? "Memproses..." : "Pesan Sekarang"}
                    </button>
                  </div>
                </form>
              </div>
            </div>
        )}

        <Footer />
      </div>
  );
};

export default DetailVilla;