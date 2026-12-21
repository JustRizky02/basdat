// CardUlasan.js
import React from "react";

const CardUlasan = ({ text, author }) => {
  return (
    <div className="h-full rounded-xl border border-[#eee] bg-white p-[1.6rem] shadow-[0_2px_8px_rgba(0,0,0,0.05)] transition-[transform,box-shadow] duration-[250ms] ease-[ease] hover:-translate-y-1.5 hover:shadow-[0_10px_24px_rgba(0,0,0,0.1)]">
      <p className="italic text-[#333]">"{text}"</p>
      <h4 className="mt-4 text-right text-[0.95rem] text-brand">- {author}</h4>
    </div>
  );
};
export default CardUlasan;
