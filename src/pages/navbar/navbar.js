import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../../config/firebase";
import { useAuth } from "../../context/authContext";
import { FaUserCircle, FaBars, FaTimes } from "react-icons/fa";

const NAV_LINKS = [
  { to: "/", label: "Beranda" },
  { to: "/daftar-villa", label: "Villa" },
  { to: "/tentang-kami", label: "Tentang Kami" },
  { to: "/bantuan", label: "Bantuan" },
];

// Catatan: sengaja tidak memakai class "navbar", "btn", dsb. karena namanya
// bentrok dengan komponen DaisyUI.
const BTN_BASE =
  "cursor-pointer rounded-lg px-[18px] py-[9px] text-[0.95rem] font-semibold transition duration-200 ease-[ease] active:scale-[0.97]";
const BTN_OUTLINE = `${BTN_BASE} border-2 border-brand bg-white text-brand hover:bg-brand hover:text-white`;
const BTN_PRIMARY = `${BTN_BASE} bg-brand text-white shadow-[0_2px_8px_rgba(41,128,185,0.35)] hover:bg-brand-dark hover:shadow-[0_4px_12px_rgba(41,128,185,0.45)]`;

const LINKS_BASE =
  "m-0 flex flex-1 list-none items-center justify-center gap-7 p-0 " +
  "max-[860px]:fixed max-[860px]:inset-x-0 max-[860px]:top-[62px] max-[860px]:flex-col max-[860px]:items-stretch max-[860px]:justify-start max-[860px]:gap-0 max-[860px]:overflow-hidden max-[860px]:bg-white max-[860px]:shadow-[0_12px_20px_rgba(0,0,0,0.08)] max-[860px]:transition-[max-height,opacity,padding] max-[860px]:duration-300 max-[860px]:ease-[ease]";
const LINKS_OPEN =
  "max-[860px]:max-h-[420px] max-[860px]:px-5 max-[860px]:pb-5 max-[860px]:pt-3 max-[860px]:opacity-100";
const LINKS_CLOSED =
  "max-[860px]:max-h-0 max-[860px]:px-5 max-[860px]:py-0 max-[860px]:opacity-0";

const LINK_BASE =
  "relative px-0.5 py-1.5 text-[0.98rem] no-underline transition-colors duration-[250ms] ease-[ease] hover:text-brand " +
  "after:absolute after:-bottom-0.5 after:left-0 after:h-0.5 after:rounded-sm after:bg-brand after:transition-[width] after:duration-[250ms] after:ease-[ease] after:content-[''] hover:after:w-full " +
  "max-[860px]:block max-[860px]:px-1 max-[860px]:py-[14px] max-[860px]:after:hidden";
const LINK_ACTIVE = "font-semibold text-brand after:w-full";
const LINK_IDLE = "font-medium text-[#333] after:w-0";

function Navbar() {
  const { user } = useAuth();
  const [isPopupVisible, setIsPopupVisible] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const popupRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Close the profile dropdown on an outside click, instead of leaving it
  // stacked in the layout permanently (this was the original bug).
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (popupRef.current && !popupRef.current.contains(event.target)) {
        setIsPopupVisible(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close menus whenever the route changes.
  useEffect(() => {
    setIsMenuOpen(false);
    setIsPopupVisible(false);
  }, [location.pathname]);

  // Subtle shadow once the page is scrolled.
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const togglePopup = () => setIsPopupVisible((prev) => !prev);

  const handleLogout = async () => {
    await signOut(auth);
    setIsPopupVisible(false);
    navigate("/");
  };

  return (
    <nav
      className={`sticky top-0 z-[1000] bg-white font-segoe transition-shadow duration-[250ms] ease-[ease] ${
        isScrolled
          ? "shadow-[0_4px_16px_rgba(0,0,0,0.08)]"
          : "shadow-[0_1px_0_rgba(0,0,0,0.06)]"
      }`}
    >
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-6 px-6 py-[14px] max-[480px]:px-4 max-[480px]:py-3">
        <Link
          to="/"
          className="shrink-0 text-[1.4rem] font-extrabold tracking-[-0.02em] text-brand-dark no-underline max-[480px]:text-[1.2rem]"
        >
          StayCationer
        </Link>

        <ul className={`${LINKS_BASE} ${isMenuOpen ? LINKS_OPEN : LINKS_CLOSED}`}>
          {NAV_LINKS.map((link) => (
            <li
              key={link.to}
              className="max-[860px]:border-b max-[860px]:border-[#f0f0f0] max-[860px]:last:border-b-0"
            >
              <Link
                to={link.to}
                className={`${LINK_BASE} ${
                  location.pathname === link.to ? LINK_ACTIVE : LINK_IDLE
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}

          {/* Auth actions collapse into the mobile menu too */}
          <li className="hidden max-[860px]:block max-[860px]:pb-1.5 max-[860px]:pt-[14px]">
            {user ? (
              <button onClick={handleLogout} className={`${BTN_OUTLINE} w-full`}>
                Keluar
              </button>
            ) : (
              <div className="flex gap-2.5">
                <Link to="/login" className="flex-1">
                  <button className={`${BTN_OUTLINE} w-full`}>Masuk</button>
                </Link>
                <Link to="/register" className="flex-1">
                  <button className={`${BTN_PRIMARY} w-full`}>Daftar</button>
                </Link>
              </div>
            )}
          </li>
        </ul>

        <div className="flex shrink-0 items-center gap-2.5 max-[860px]:hidden">
          {user ? (
            <div className="relative" ref={popupRef}>
              <button
                className="flex cursor-pointer items-center gap-2 rounded-full px-2.5 py-1.5 transition-colors duration-200 ease-[ease] hover:bg-[#f2f6fa]"
                onClick={togglePopup}
                aria-haspopup="true"
                aria-expanded={isPopupVisible}
              >
                <FaUserCircle size={26} className="shrink-0 text-brand" />
                <span className="max-w-[140px] overflow-hidden text-ellipsis whitespace-nowrap text-[0.95rem] font-semibold text-[#333]">
                  {user.displayName || "Akun"}
                </span>
              </button>

              <div
                className={`absolute right-0 top-[calc(100%+10px)] z-[1100] min-w-[220px] rounded-xl bg-white p-4 shadow-[0_10px_30px_rgba(0,0,0,0.15)] transition-[opacity,transform,visibility] duration-[180ms] ease-[ease] ${
                  isPopupVisible
                    ? "pointer-events-auto visible translate-y-0 scale-100 opacity-100"
                    : "pointer-events-none invisible -translate-y-2 scale-[0.98] opacity-0"
                }`}
              >
                <p className="mb-0.5 text-base font-bold text-[#1a1a1a]">
                  {user.displayName}
                </p>
                <p className="mb-[14px] break-all text-[0.85rem] text-[#777]">
                  {user.email}
                </p>
                <button
                  onClick={handleLogout}
                  className="w-full cursor-pointer rounded-lg bg-[#fdecea] p-[9px] font-semibold text-[#d64545] transition-colors duration-200 ease-[ease] hover:bg-[#f9d3d0]"
                >
                  Keluar
                </button>
              </div>
            </div>
          ) : (
            <>
              <Link to="/login">
                <button className={BTN_OUTLINE}>Masuk</button>
              </Link>
              <Link to="/register">
                <button className={BTN_PRIMARY}>Daftar</button>
              </Link>
            </>
          )}
        </div>

        <button
          className="hidden cursor-pointer p-1.5 text-brand max-[860px]:block"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
