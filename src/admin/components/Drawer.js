import { Link, useLocation } from "react-router-dom";
import {
    HomeIcon,
    UserIcon,
    HomeModernIcon,
    ClipboardDocumentListIcon,
    ArrowRightOnRectangleIcon,
} from "@heroicons/react/24/solid";

const NAV_ITEMS = [
    { to: "/admin/dashboard", label: "Dashboard", icon: HomeIcon },
    { to: "/admin/users", label: "User", icon: UserIcon },
    { to: "/admin/villas", label: "Villa", icon: HomeModernIcon },
    {
        to: "/admin/reservations",
        label: "Reservasi",
        icon: ClipboardDocumentListIcon,
    },
];

const Drawer = ({ handleLogout }) => {
    const location = useLocation();

    return (
        <>
            <label
                htmlFor="my-drawer-2"
                aria-label="close sidebar"
                className="drawer-overlay"
            ></label>

            <div className="flex min-h-full w-80 flex-col bg-white font-segoe">
                {/* Brand header */}
                <div className="bg-[linear-gradient(135deg,#2980b9_0%,#1c6ea4_100%)] px-6 py-7 text-white">
                    <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15 text-lg font-extrabold backdrop-blur-sm">
                            SC
                        </div>
                        <div>
                            <p className="text-[1.15rem] font-extrabold leading-tight">
                                StayCationer
                            </p>
                            <p className="text-[0.78rem] text-[#dbeeff]">Admin Panel</p>
                        </div>
                    </div>
                </div>

                {/* Navigasi */}
                <ul className="menu flex-1 space-y-1.5 p-5">
                    {NAV_ITEMS.map((item) => {
                        const Icon = item.icon;
                        const isActive = location.pathname.startsWith(item.to);
                        return (
                            <li key={item.to}>
                                <Link
                                    to={item.to}
                                    className={`group flex items-center gap-3 rounded-xl px-4 py-3 font-medium transition-all duration-200 ease-[ease] ${
                                        isActive
                                            ? "bg-brand text-white shadow-[0_6px_16px_rgba(41,128,185,0.3)]"
                                            : "text-[#4a5b68] hover:translate-x-1 hover:bg-[#eaf4fb] hover:text-brand"
                                    }`}
                                >
                                    <Icon
                                        className={`h-5 w-5 shrink-0 transition-transform duration-200 ease-[ease] ${
                                            isActive ? "" : "group-hover:scale-110"
                                        }`}
                                    />
                                    <span>{item.label}</span>
                                    {isActive && (
                                        <span className="ml-auto h-1.5 w-1.5 rounded-full bg-white" />
                                    )}
                                </Link>
                            </li>
                        );
                    })}
                </ul>

                {/* Logout */}
                <div className="border-t border-[#eef1f4] p-5">
                    <button
                        onClick={handleLogout}
                        className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#fdecea] p-3 font-semibold text-[#d64545] transition-colors duration-200 ease-[ease] hover:bg-[#e74c3c] hover:text-white"
                    >
                        <ArrowRightOnRectangleIcon className="h-5 w-5" />
                        Logout
                    </button>
                </div>
            </div>
        </>
    );
};

export default Drawer;
