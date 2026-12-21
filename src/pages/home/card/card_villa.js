import React from "react";
import { Link } from "react-router-dom";

const CardVilla = ({ link, image, name, price }) => {
  return (
    <Link to={link || "#"}>
      <div className="w-[300px] overflow-hidden rounded-[10px] bg-white text-left font-arial shadow-[0_4px_6px_rgba(0,0,0,0.1)] transition-[transform,box-shadow] duration-300 ease-[ease] hover:-translate-y-[10px] hover:shadow-[0_8px_12px_rgba(0,0,0,0.2)]">
        <div className="h-[200px] w-full overflow-hidden">
          <img src={image} alt={name} className="h-full w-full object-cover" />
        </div>
        <div className="p-4">
          <h3 className="mb-2 text-[1.4rem] font-bold text-black">{name}</h3>
          <p className="text-base font-medium text-[#007bff]">{price}</p>
        </div>
      </div>
    </Link>
  );
};

export default CardVilla;
