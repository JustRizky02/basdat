import React, { useState } from "react";
import "../../css/bantuancss/bantuan.css";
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

    return (
        <div className="bantuan">
            <Navbar />
            <div className="bantuan__container">
                {submitted ? (
                    <div className="bantuan__thankyou">
                        <h2 className="bantuan__title--thankyou">
                            Terima kasih!
                        </h2>
                        <p className="bantuan__message">
                            Kami telah menerima pesan Anda dan akan segera menghubungi Anda.
                        </p>
                    </div>
                ) : (
                    <div className="form-card">
                        <h1 className="form-card__title">Form Bantuan</h1>
                        <form className="form-card__form" onSubmit={handleSubmit}>
                            <div className="form-card__group">
                                <label className="form-card__label" htmlFor="name">Nama</label>
                                <input
                                    id="name"
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Masukkan nama Anda"
                                    required
                                    className="form-card__input"
                                />
                            </div>
                            <div className="form-card__group">
                                <label className="form-card__label" htmlFor="email">Email</label>
                                <input
                                    id="email"
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Masukkan email Anda"
                                    required
                                    className="form-card__input"
                                />
                            </div>
                            <div className="form-card__group">
                                <label className="form-card__label" htmlFor="category">Kategori</label>
                                <select
                                    id="category"
                                    name="category"
                                    value={formData.category}
                                    onChange={handleChange}
                                    className="form-card__select"
                                >
                                    <option value="General Inquiry">Pertanyaan Umum</option>
                                    <option value="Technical Issue">Masalah Teknis</option>
                                    <option value="Billing">Tagihan</option>
                                </select>
                            </div>
                            <div className="form-card__group">
                                <label className="form-card__label" htmlFor="message">Pesan</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Tulis pesan Anda di sini"
                                    rows="4"
                                    required
                                    className="form-card__textarea"
                                ></textarea>
                            </div>
                            <button className="form-card__submit" type="submit">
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
