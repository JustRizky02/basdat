import { signOut } from "firebase/auth";
import { auth } from "../../config/firebase";
import Drawer from "../components/Drawer";
import { Outlet, useNavigate } from "react-router-dom";
import { Bars3Icon } from "@heroicons/react/24/outline";

const AdminLayout = () => {
    const navigate = useNavigate();
    const handleLogout = async () => {
        await signOut(auth);
        navigate("/login");
    };
    return (
        <div className="drawer lg:drawer-open" data-theme="staycationer">
            <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />
            <div className="drawer-content flex min-h-screen flex-col bg-[#f6fafd] font-segoe">
                {/* Topbar, hanya tampil di layar kecil */}
                <div className="sticky top-0 z-[100] flex items-center justify-between bg-white px-4 py-3 shadow-[0_1px_0_rgba(0,0,0,0.06)] lg:hidden">
          <span className="text-[1.1rem] font-extrabold text-brand-dark">
            StayCationer
          </span>
                    <label
                        htmlFor="my-drawer-2"
                        className="flex cursor-pointer items-center gap-2 rounded-lg border-[1.5px] border-brand px-3 py-1.5 text-sm font-semibold text-brand transition-colors duration-200 ease-[ease] hover:bg-brand hover:text-white"
                    >
                        <Bars3Icon className="h-5 w-5" />
                        Menu
                    </label>
                </div>

                {/* Konten halaman utama */}
                <main className="flex-1 px-4 py-5 sm:px-6 sm:py-7">
                    <Outlet />
                </main>
            </div>
            <div className="drawer-side z-[200]">
                <label
                    htmlFor="my-drawer-2"
                    className="drawer-overlay lg:hidden"
                ></label>
                <Drawer handleLogout={handleLogout} />
            </div>
        </div>
    );
};

export default AdminLayout;
