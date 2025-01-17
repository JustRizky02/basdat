import React from "react";
import "../../css/villacss/detail_villa.css";
import Footer from "../footer/footer";
import Navbar from "../navbar/navbar";

const DetailVilla = () => {
    return (
        <div>
            <Navbar/>
            <div className="villa-detail-container">
                {/* Bagian Gambar dan Deskripsi Utama */}
                <div className="villa-main-content">
                    <div className="villa-images">
                        <img
                            src="/assets/gambar.png"
                            alt="Villa"
                            className="villa-main-image"
                        />
                        <div className="villa-thumbnail">
                            <img
                                src="/assets/gambar1.png"
                                alt="Thumbnail 1"
                                className="villa-thumb"
                            />
                            <img
                                src="/assets/gambar1.png"
                                alt="Thumbnail 2"
                                className="villa-thumb"
                            />
                            <img
                                src="/assets/gambar2.png"
                                alt="Thumbnail 3"
                                className="villa-thumb"
                            />
                        </div>
                        <div className="villa-description1">
                            <h3>Villa Batu Bata</h3>
                            <p>blablablablalb</p>
                            <p>blablabalblabla</p>
                            <p>bacabacabacabaca</p>
                            <p>tulistulistulis</p>
                        </div>
                    </div>

                </div>

                {/* Konten Tambahan di Bawah */}
                <div className="villa-additional-content">
                    <div className="villa-description2">
                        <h3>Deskripsi</h3>
                        <p>Vila bla bla bla, dengan 5 kamar tidur, 3 Toilet, 2 Lantai</p>
                    </div>

                    <div className="villa-facilities">
                        <div className="facility">
                            <span>Parkir Mobil</span>
                            <span>max 4 mobil</span>
                        </div>
                        <div className="facility">
                            <span>Kapasitas</span>
                            <span>max 20 org</span>
                        </div>
                        <div className="facility">
                            <span>Peralatan Dapur</span>
                            <span>lengkap</span>
                        </div>
                        <div className="facility">
                            <span>Kolam Renang</span>
                        </div>
                    </div>

                    <button className="reservation-btn">Reservasi</button>
                </div>
            </div>

            <Footer/>
        </div>
    );
};

export default DetailVilla;
