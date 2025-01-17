import Navbar from "../navbar/navbar";
import React from "react";
import Footer from "../footer/footer";
import "../../css/tentangkamicss/tentang_kami.css"

const TentangKami = () => {
return (
    <div className="tentangkami-container">
        <Navbar></Navbar>
        {/* Hero Section */}
        <section className="section-deskripsi">

            <h1>Tentang Kami</h1>
            <p>
                Selamat datang di StayCationer, platform reservasi villa terbaik yang dirancang untuk membantu Anda
                menemukan dan memesan villa impian dengan mudah dan nyaman.
            </p>
            <p>Kami percaya bahwa liburan yang sempurna dimulai dari tempat menginap yang istimewa, dan itulah mengapa
                kami hadir untuk memberikan solusi terbaik bagi perjalanan Anda.</p>
        </section>
        <section className="section-isi">

            <h1>Deskripsi</h1>
            <p>
                harus masukin deskripsi
            </p>
        </section>
        <Footer/>
    </div>
);
};
export default TentangKami;