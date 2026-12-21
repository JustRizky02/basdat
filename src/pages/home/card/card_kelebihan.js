// CardKelebihan.js
import React from "react";

const CardKelebihan = ({ title, description }) => {
  return (
    <div className="h-full rounded-xl border border-[#e1edf7] bg-white px-[1.4rem] py-[1.6rem] text-center shadow-[0_2px_8px_rgba(20,60,90,0.05)] transition-[transform,box-shadow] duration-[250ms] ease-[ease] hover:-translate-y-1.5 hover:shadow-[0_10px_24px_rgba(20,60,90,0.12)]">
      <h3 className="mb-[10px] text-[1.1rem] text-brand">{title}</h3>
      <p className="text-[0.95rem] text-[#5a6b78]">{description}</p>
    </div>
  );
};

export default CardKelebihan;
