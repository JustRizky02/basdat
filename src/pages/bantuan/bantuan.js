import React, { useState } from "react";
import Navbar from "../navbar/navbar";
import Footer from "../footer/footer";

const Bantuan = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
        category: "General Inquiry",
    });

    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Form submitted:", formData);
        setSubmitted(true);
    };

    const fieldClass =
        "w-full rounded-[5px] border border-[#e5e7eb] p-2.5 text-base transition-colors duration-200 focus:border-[#2563eb] focus:outline-none focus:shadow-[0_0_5px_rgba(37,99,235,0.5)]";
    const groupClass = "mb-[15px]";
    const labelClass = "mb-[5px] block font-semibold text-[#374151]";

    return (
        <div className="flex min-h-screen flex-col bg-[#f3f4f6] font-arial">
            <Navbar />
            <div className="flex flex-1 items-center justify-center p-5">
                {submitted ? (
                    <div className="text-center">
                        <h2 className="mb-2.5 text-2xl text-[#22c55e]">
                            Terima kasih!
                        </h2>
                        <p className="text-[#4b5563]">
                            Kami telah menerima pesan Anda dan akan segera menghubungi Anda.
                        </p>
                    </div>
                ) : (
                    <div className="w-[90%] rounded-[10px] bg-white p-5 shadow-[0_4px_6px_rgba(0,0,0,0.1)]">
                        <h1 className="mb-5 text-center text-[1.8rem] text-[#2563eb]">Form Bantuan</h1>
                        <form onSubmit={handleSubmit}>
                            <div className={groupClass}>
                                <label className={labelClass} htmlFor="name">Nama</label>
                                <input
                                    id="name"
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Masukkan nama Anda"
                                    required
                                    className={fieldClass}
                                />
                            </div>
                            <div className={groupClass}>
                                <label className={labelClass} htmlFor="email">Email</label>
                                <input
                                    id="email"
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Masukkan email Anda"
                                    required
                                    className={fieldClass}
                                />
                            </div>
                            <div className={groupClass}>
                                <label className={labelClass} htmlFor="category">Kategori</label>
                                <select
                                    id="category"
                                    name="category"
                                    value={formData.category}
                                    onChange={handleChange}
                                    className={fieldClass}
                                >
                                    <option value="General Inquiry">Pertanyaan Umum</option>
                                    <option value="Technical Issue">Masalah Teknis</option>
                                    <option value="Billing">Tagihan</option>
                                </select>
                            </div>
                            <div className={groupClass}>
                                <label className={labelClass} htmlFor="message">Pesan</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Tulis pesan Anda di sini"
                                    rows="4"
                                    required
                                    className={fieldClass}
                                ></textarea>
                            </div>
                            <button
                                className="block w-full cursor-pointer rounded-[5px] bg-[#2563eb] p-3 text-base text-white transition-colors duration-300 hover:bg-[#1e3a8a]"
                                type="submit"
                            >
                                Kirim Pesan
                            </button>
                        </form>
                    </div>
                )}
            </div>
            <Footer />
        </div>
    );
};

export default Bantuan;
