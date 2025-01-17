// Home.js
import React from "react";
import "../../css/homecss/home.css";
import CardVilla from "./card/card_villa";
import CardKelebihan from "./card/card_kelebihan";
import CardUlasan from "./card/card_ulasan";
import Navbar from "../navbar/navbar";
import Footer from "../footer/footer";
import NavbarAfter from "../navbar/navbar_afterlogin";

const Home = () => {
    return (
        <div className="home-container">
            <NavbarAfter/>
            {/* Hero Section */}
            <section className="hero">

                <h1>Temukan Villa Idaman Anda</h1>
                <p>
                    Rasakan kenyamanan di Villa Impian Anda! Nikmati pemandangan indah,
                </p>
                <p>fasilitas lengkap, dan suasana yang menenangkan di setiap sudut villa kami.</p>
                <button className = "button-cari">Cari Villa Sekarang</button>
            </section>


            {/* Pilihan Villa */}
            <section className="villa-section">
                <h2>Pilihan Villa Terbaik untuk Liburan Tak Terlupakan</h2>
                <div className="villa-list">
                    <CardVilla image="assets/gambar1.png" name="Villa Asbun" price="1,000,000/malam"/>
                    <CardVilla image="assets/gambar1.png" name="Villa Asbun" price="1,200,000/malam"/>
                    <CardVilla image="assets/gambar1.png" name="Villa Asbun" price="1,500,000/malam"/>
                </div>
                <button className="button-lihat-semua">Lihat Semua Villa</button>
            </section>

            {/* Kenapa Memilih Kami */}
            <section className="advantages-section">
                <h2>Kenapa Memilih Kami?</h2>
                <div className="advantages-list">
                    <CardKelebihan title="Villa Premium" description="Nikmati fasilitas terbaik di setiap villa kami."/>
                    <CardKelebihan title="Reservasi Mudah" description="Proses reservasi cepat dan praktis."/>
                    <CardKelebihan title="Review & Rekomendasi Nyata"
                                   description="Berdasarkan pengalaman pelanggan kami."/>
                </div>
            </section>

            {/* Ulasan Pelanggan */}
            <section className="reviews-section">
                <h2>Apa Kata Mereka yang Sudah Menginap?</h2>
                <div className="reviews-list">
                    <CardUlasan
                        text="Pengalaman yang sangat nyaman! Kami menikmati kenyamanan dan ketenangan di villa pilihan kami."
                        author="John Doe"/>
                    <CardUlasan text="Villa ini benar-benar terbaik! Sangat cocok untuk liburan keluarga."
                                author="Jane Smith"/>
                    <CardUlasan text="Pelayanan yang luar biasa! Kami pasti akan kembali lagi." author="Alex Johnson"/>
                </div>
            </section>
            <Footer />
        </div>
    );
};

export default Home;