import React from "react";
import { Link } from "react-router-dom";

function CardVillaList({ villa }) {
  const { id, images, name, location, price_per_night, capacity } = villa;

  // Fungsi untuk format harga
  const formatPrice = (price) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <Link
      to={`/daftar-villa/${id}`}
      className="block w-full overflow-hidden rounded-[10px] bg-white text-left font-arial text-inherit no-underline shadow-[0_4px_6px_rgba(0,0,0,0.1)] transition-[transform,box-shadow] duration-300 ease-[ease] hover:-translate-y-[10px] hover:shadow-[0_8px_12px_rgba(0,0,0,0.2)]"
    >
      <div className="h-[200px] w-full overflow-hidden">
        {images && (
          <img src={images} alt={name} className="h-full w-full object-cover" />
        )}
      </div>
      <div className="p-4">
        <h3 className="mb-2 text-[1.4rem] font-bold text-black">{name}</h3>
        <p className="text-base font-medium text-[#007bff]">
          {formatPrice(price_per_night)}
        </p>{" "}
        {/* Format harga */}
        <a
          href={`/villa/${name}`}
          className="mt-2 inline-block text-[0.9rem] text-[#007bff] no-underline transition-colors duration-200 ease-[ease] hover:text-[#0056b3]"
        >
          View Detail
        </a>
      </div>
    </Link>
  );
}

export default CardVillaList;
