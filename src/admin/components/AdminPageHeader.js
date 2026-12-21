import React from "react";

// Header halaman yang konsisten di seluruh panel admin: ikon bulat berwarna
// brand, judul + subjudul, dan slot opsional di kanan untuk tombol aksi.
const AdminPageHeader = ({ icon: Icon, title, subtitle, children }) => {
    return (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 animate-dash-fade-down">
            <div className="flex items-center gap-4">
                {Icon && (
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[linear-gradient(135deg,#2980b9,#6fb3e0)] text-white shadow-[0_6px_16px_rgba(41,128,185,0.28)]">
                        <Icon className="h-6 w-6" />
                    </div>
                )}
                <div>
                    <h1 className="text-[1.6rem] font-extrabold leading-tight text-[#1a2b3c] sm:text-[1.9rem]">
                        {title}
                    </h1>
                    {subtitle && (
                        <p className="text-[0.9rem] text-[#7a8894]">{subtitle}</p>
                    )}
                </div>
            </div>
            {children && <div className="flex shrink-0 items-center gap-2">{children}</div>}
        </div>
    );
};

export default AdminPageHeader;
