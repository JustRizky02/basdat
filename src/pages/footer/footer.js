import React from "react";
import { Link } from "react-router-dom";

const linkClass =
  "text-base text-white no-underline transition-colors duration-300 ease-[ease] hover:text-[#00d4ff]";

const Footer = () => {
  return (
    <footer className="bg-[#1679a2] px-5 py-10 text-white">
      <div className="flex flex-wrap items-start justify-between max-[768px]:flex-col max-[768px]:items-center max-[768px]:text-center">
        <div className="max-w-[300px] max-[768px]:mb-5">
          <h2 className="text-[1.8rem] font-bold">StayCationer</h2>
          <p className="mt-2.5 text-base">
            Pilihan Villa Terbaik untuk Liburan Tak Terlupakan
          </p>
        </div>

        <div>
          <ul>
            <li className="my-2.5">
              <Link to="/" className={linkClass}>
                Beranda
              </Link>
            </li>
            <li className="my-2.5">
              <Link to="/daftar-villa" className={linkClass}>
                Daftar Villa
              </Link>
            </li>
            <li className="my-2.5">
              <a href="#blog" className={linkClass}>
                Blog
              </a>
            </li>
            <li className="my-2.5">
              <Link to="/tentang-kami" className={linkClass}>
                Tentang Kami
              </Link>
            </li>
          </ul>
        </div>

        <div className="flex gap-[15px] max-[768px]:justify-center">
          {[
            { href: "https://instagram.com", icon: "fa-instagram" },
            { href: "https://twitter.com", icon: "fa-twitter" },
            { href: "https://tiktok.com", icon: "fa-tiktok" },
          ].map((social) => (
            <a
              key={social.icon}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="text-2xl text-white transition-colors duration-300 ease-[ease] hover:text-[#00d4ff]"
            >
              <i className={`fab ${social.icon}`}></i>
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
