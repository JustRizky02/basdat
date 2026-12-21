import React, { useEffect, useMemo, useState } from "react";
import Navbar from "../navbar/navbar";
import CardVillalist from "../villa/card_villa/card_villalist";
import Footer from "../footer/footer";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../config/firebase";
import {
  AdjustmentsHorizontalIcon,
  ChevronDownIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";

const SORT_OPTIONS = [
  { value: "recommended", label: "Rekomendasi" },
  { value: "price-asc", label: "Harga: Termurah" },
  { value: "price-desc", label: "Harga: Termahal" },
  { value: "name-asc", label: "Nama: A - Z" },
];

const EMPTY_FILTERS = {
  location: "",
  minPrice: "",
  maxPrice: "",
  capacity: "",
  sort: "recommended",
};

// const formatPrice = (value) =>
//   new Intl.NumberFormat("id-ID", {
//     style: "currency",
//     currency: "IDR",
//     minimumFractionDigits: 0,
//   }).format(value);

function Listvilla() {
  const [villas, setVillas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  useEffect(() => {
    const fetchVillas = async () => {
      try {
        const villasCollection = collection(db, "villas");
        const villaSnapshot = await getDocs(villasCollection);
        const villaList = villaSnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setVillas(villaList);
      } catch (error) {
        console.error("Error fetching villas: ", error);
      } finally {
        setLoading(false);
      }
    };

    fetchVillas();
  }, []);

  // Lokasi populer diambil otomatis dari data villa, bukan daftar tetap,
  // supaya chip filter selalu relevan dengan isi database.
  // const popularLocations = useMemo(() => {
  //   const counts = new Map();
  //   villas.forEach((villa) => {
  //     if (!villa.location) return;
  //     counts.set(villa.location, (counts.get(villa.location) || 0) + 1);
  //   });
  //   return [...counts.entries()]
  //     .sort((a, b) => b[1] - a[1])
  //     .slice(0, 6)
  //     .map(([location]) => location);
  // }, [villas]);

  const maxAvailablePrice = useMemo(() => {
    if (villas.length === 0) return 0;
    return Math.max(...villas.map((v) => Number(v.price_per_night) || 0));
  }, [villas]);

  const filteredVillas = useMemo(() => {
    const lowerCaseQuery = searchQuery.toLowerCase();
    const minPrice = Number(filters.minPrice) || 0;
    const maxPrice = Number(filters.maxPrice) || Infinity;
    const minCapacity = Number(filters.capacity) || 0;

    const result = villas.filter((villa) => {
      const matchesQuery =
        villa.name?.toLowerCase().includes(lowerCaseQuery) ||
        villa.location?.toLowerCase().includes(lowerCaseQuery);
      const matchesLocation =
        !filters.location || villa.location === filters.location;
      const price = Number(villa.price_per_night) || 0;
      const matchesPrice = price >= minPrice && price <= maxPrice;
      const matchesCapacity = (Number(villa.capacity) || 0) >= minCapacity;

      return (
        matchesQuery && matchesLocation && matchesPrice && matchesCapacity
      );
    });

    switch (filters.sort) {
      case "price-asc":
        result.sort(
          (a, b) => (Number(a.price_per_night) || 0) - (Number(b.price_per_night) || 0),
        );
        break;
      case "price-desc":
        result.sort(
          (a, b) => (Number(b.price_per_night) || 0) - (Number(a.price_per_night) || 0),
        );
        break;
      case "name-asc":
        result.sort((a, b) => (a.name || "").localeCompare(b.name || ""));
        break;
      default:
        break;
    }

    return result;
  }, [villas, searchQuery, filters]);

  const activeFilterCount = [
    filters.location,
    filters.minPrice,
    filters.maxPrice,
    filters.capacity,
    filters.sort !== "recommended" ? filters.sort : "",
  ].filter(Boolean).length;

  const updateFilter = (key, value) =>
    setFilters((prev) => ({ ...prev, [key]: value }));

  const resetFilters = () => setFilters(EMPTY_FILTERS);

  const inputClass =
    "w-full rounded-lg border-[1.5px] border-[#dde4ea] px-3.5 py-2.5 text-[0.9rem] text-[#333] transition-[border-color,box-shadow] duration-200 ease-[ease] focus:border-brand focus:outline-none focus:shadow-[0_0_0_3px_rgba(41,128,185,0.12)]";
  const labelClass =
    "mb-1.5 block text-[0.78rem] font-semibold uppercase tracking-[0.04em] text-[#8a97a3]";

  return (
    <div>
      <Navbar />
      <header className="animate-villa-hero-fade-in bg-[linear-gradient(135deg,#eaf4fb_0%,#f7fafc_100%)] px-[clamp(20px,6vw,80px)] py-[clamp(2.2rem,5vw,3.2rem)] text-center">
        <h1 className="mb-[10px] text-[clamp(1.5rem,3vw,2.1rem)] text-[#1a2b3c]">
          Telusuri berbagai pilihan villa terbaik kami
        </h1>
        <p className="mb-6 text-base text-[#667]">
          Temukan tempat sempurna untuk bersantai dan menikmati liburan tak
          terlupakan
        </p>

        {/* Search + filter bar */}
        <div className="mx-auto flex w-[min(700px,100%)] flex-col gap-3">
          <div className="flex gap-2.5 max-[560px]:flex-col">
            <div className="relative flex-1">
              <svg
                className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-[#9aa8b3]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 21l-4.35-4.35M17 10.5a6.5 6.5 0 11-13 0 6.5 6.5 0 0113 0z"
                />
              </svg>
              <input
                type="text"
                placeholder="Masukkan nama lokasi atau villa..."
                className="w-full rounded-full border-[1.5px] border-[#dde4ea] bg-white py-[13px] pl-11 pr-[18px] text-[0.95rem] transition-[border-color,box-shadow] duration-200 ease-[ease] focus:border-brand focus:outline-none focus:shadow-[0_0_0_4px_rgba(41,128,185,0.12)]"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <button
              type="button"
              onClick={() => setIsFilterOpen((prev) => !prev)}
              className={`relative flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border-[1.5px] px-5 py-[13px] text-[0.95rem] font-semibold transition-[background-color,border-color,color,transform] duration-200 ease-[ease] active:scale-[0.97] max-[560px]:justify-between ${
                isFilterOpen
                  ? "border-brand bg-brand text-white"
                  : "border-[#dde4ea] bg-white text-[#334] hover:border-brand hover:text-brand"
              }`}
              aria-expanded={isFilterOpen}
            >
              <AdjustmentsHorizontalIcon className="h-[18px] w-[18px]" />
              Filter
              {activeFilterCount > 0 && (
                <span className="flex h-5 min-w-5 animate-pop-in items-center justify-center rounded-full bg-[#f2b134] px-1 text-[0.72rem] font-bold text-white">
                  {activeFilterCount}
                </span>
              )}
              <ChevronDownIcon
                className={`h-4 w-4 shrink-0 transition-transform duration-300 ease-[ease] ${
                  isFilterOpen ? "rotate-180" : "rotate-0"
                }`}
              />
            </button>
          </div>



          {/* Panel filter lanjutan */}
          <div
            className={`overflow-hidden text-left transition-[max-height,opacity] duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isFilterOpen
                ? "animate-filter-panel-in max-h-[420px] opacity-100"
                : "max-h-0 opacity-0"
            }`}
          >
            <div className="mt-1 grid grid-cols-[repeat(auto-fit,minmax(140px,1fr))] gap-4 rounded-2xl border border-[#e6edf3] bg-white p-5 shadow-[0_10px_30px_rgba(20,40,60,0.08)]">
              <div>
                <label className={labelClass}>Harga Min</label>
                <input
                  type="number"
                  min="0"
                  placeholder="Rp 0"
                  className={inputClass}
                  value={filters.minPrice}
                  onChange={(e) => updateFilter("minPrice", e.target.value)}
                />
              </div>
              <div>
                <label className={labelClass}>Harga Maks</label>
                <input
                  type="number"
                  min="0"
                  placeholder={
                    maxAvailablePrice
                      ? `Rp ${maxAvailablePrice.toLocaleString("id-ID")}`
                      : "Tanpa batas"
                  }
                  className={inputClass}
                  value={filters.maxPrice}
                  onChange={(e) => updateFilter("maxPrice", e.target.value)}
                />
              </div>
              <div>
                <label className={labelClass}>Kapasitas Min</label>
                <select
                  className={inputClass}
                  value={filters.capacity}
                  onChange={(e) => updateFilter("capacity", e.target.value)}
                >
                  <option value="">Semua</option>
                  {[2, 4, 6, 8, 10].map((n) => (
                    <option key={n} value={n}>
                      {n}+ orang
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className={labelClass}>Urutkan</label>
                <select
                  className={inputClass}
                  value={filters.sort}
                  onChange={(e) => updateFilter("sort", e.target.value)}
                >
                  {SORT_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              {activeFilterCount > 0 && (
                <div className="col-span-full flex justify-end border-t border-[#eef1f4] pt-3">
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="flex cursor-pointer items-center gap-1.5 text-[0.85rem] font-semibold text-[#c0392b] transition-colors duration-200 ease-[ease] hover:text-[#e74c3c]"
                  >
                    <XMarkIcon className="h-4 w-4" />
                    Reset Filter
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <section className="bg-white px-[clamp(20px,6vw,80px)] py-[clamp(2.5rem,5vw,4rem)]">
        <div className="mx-auto mb-[2.2rem] flex max-w-[1100px] flex-wrap items-end justify-between gap-3 text-center sm:text-left">
          <h2 className="mx-auto text-[clamp(1.4rem,3vw,2rem)] text-[#1a2b3c] sm:mx-0">
            Pilihan Villa Terbaik untuk Liburan Tak Terlupakan
          </h2>
          {!loading && (
            <p className="mx-auto text-[0.9rem] text-[#8a97a3] sm:mx-0">
              {filteredVillas.length} villa ditemukan
            </p>
          )}
        </div>

        {loading ? (
          <div className="mx-auto grid max-w-[1100px] grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-6 max-sm:grid-cols-1">
            {[1, 2, 3].map((placeholder) => (
              <div
                key={placeholder}
                className="h-[280px] animate-shimmer rounded-[10px] bg-[linear-gradient(90deg,#eef1f4_25%,#f7f9fb_37%,#eef1f4_63%)] bg-[length:400%_100%]"
              />
            ))}
          </div>
        ) : filteredVillas.length > 0 ? (
          <div className="mx-auto grid max-w-[1100px] grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-6 max-sm:grid-cols-1">
            {filteredVillas.map((villa, index) => (
              <div
                key={villa.id}
                className="animate-card-fade-up"
                style={{ animationDelay: `${Math.min(index, 6) * 0.08}s` }}
              >
                <CardVillalist villa={villa} />
              </div>
            ))}
          </div>
        ) : (
          <div className="mx-auto max-w-[420px] animate-card-fade-up py-10 text-center">
            <p className="mb-3 text-[2.2rem]">🏝️</p>
            <p className="mb-4 text-[#556]">
              Tidak ada villa yang cocok dengan pencarian atau filter Anda.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                resetFilters();
              }}
              className="cursor-pointer rounded-lg border-[1.5px] border-brand px-5 py-2 text-[0.9rem] font-semibold text-brand transition-colors duration-200 ease-[ease] hover:bg-brand hover:text-white"
            >
              Hapus semua filter
            </button>
          </div>
        )}
      </section>
      <Footer />
    </div>
  );
}

export default Listvilla;
