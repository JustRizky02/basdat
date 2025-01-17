import React from "react";
import "../../css/villacss/cssvilla.css"; // Pastikan Anda memiliki file CSS terpisah untuk styling
//import { Link } from "react-router-dom";
import Navbar from "../navbar/navbar";
import CardVillalist from "../villa/card_villa/card_villalist";
import Footer from "../footer/footer";
//import {Link} from "react-router-dom";

function Listvilla() {
    return (
        <div>
            <Navbar/>
                <header className="hero_villa">
                    <h1>Telusuri berbagai pilihan villa terbaik kami</h1>
                    <p>
                        Temukan tempat sempurna untuk bersantai dan menikmati liburan tak
                        terlupakan
                    </p>
                    <input
                        type="text"
                        placeholder="Masukkan nama lokasi atau villa..."
                        className="search-bar"
                    />
                    <button className="btn-search">Cari</button>
                </header>

                <section className="villa-section">
                    <h2>Pilihan Villa Terbaik untuk Liburan Tak Terlupakan</h2>
                    <div className="villa-list">
                        <CardVillalist image="assets/gambar1.png" name="Villa Asbun" price="1,000,000/malam"/>
                        <CardVillalist image="assets/gambar1.png" name="Villa Asbun" price="1,200,000/malam" />
                        <CardVillalist image="assets/gambar1.png" name="Villa Asbun" price="1,500,000/malam" />
                        <CardVillalist name="Villa Asbun" price="1,200,000/malam" />
                        <CardVillalist name="Villa Asbun" price="1,500,000/malam" />
                        <CardVillalist name="Villa Asbun" price="1,200,000/malam" />
                        <CardVillalist name="Villa Asbun" price="1,500,000/malam" />
                    </div>

                </section>
            <Footer />
            </div>
            );
}

export default Listvilla;
