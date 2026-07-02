import Navbar from "../navbar/navbar";
import React from "react";
import Footer from "../footer/footer";
import "../../css/tentangkamicss/tentang_kami.css";

const TentangKami = () => {
  return (
    <div className="tentangkami-container">
      <Navbar></Navbar>
      {/* Hero Section */}
      <section className="section-deskripsi">
        <h1>Tentang Kami</h1>
        <p>
          Selamat datang di StayCationer, platform reservasi villa terbaik yang
          dirancang untuk membantu Anda menemukan dan memesan villa impian
          dengan mudah dan nyaman.
        </p>
        <p>
          Kami percaya bahwa liburan yang sempurna dimulai dari tempat menginap
          yang istimewa, dan itulah mengapa kami hadir untuk memberikan solusi
          terbaik bagi perjalanan Anda.
        </p>
      </section>
      <section className="section-isi">
        <h1>Deskripsi</h1>
        <p>
          Pariwisata merupakan salah satu sektor yang terus berkembang pesat,
          terutama dengan meningkatnya minat masyarakat terhadap konsep liburan
          yang lebih personal dan eksklusif. Salah satu tren yang semakin
          diminati adalah staycation, yaitu kegiatan berlibur tanpa perlu
          bepergian jauh, dengan tujuan menikmati suasana nyaman di penginapan
          seperti villa, resort, atau akomodasi lainnya. Dalam konteks ini,
          pengelolaan villa menjadi salah satu aspek penting yang menentukan
          kualitas pengalaman staycation bagi wisatawan.
        </p>
        <p />
        <p>
          Meskipun permintaan terhadap penginapan villa terus meningkat, masih
          banyak pengelola villa yang menggunakan sistem manual dalam hal
          reservasi, pengelolaan data pelanggan, dan manajemen operasional.
          Sistem manual ini rentan terhadap kesalahan, seperti overbooking,
          kehilangan data pelanggan, hingga kesalahan penghitungan biaya, yang
          pada akhirnya dapat menurunkan tingkat kepuasan pelanggan. Selain itu,
          calon pelanggan seringkali menghadapi kendala dalam mencari informasi
          lengkap, seperti ketersediaan villa, fasilitas yang disediakan, hingga
          proses reservasi yang tidak efisien.
        </p>
        <p />
        <p>
          “StayCationer” hadir sebagai solusi digital yang dirancang untuk
          mengatasi permasalahan tersebut. Sistem ini merupakan platform
          berbasis web yang mengintegrasikan fungsi reservasi dan manajemen
          villa dalam satu kesatuan. Dengan StayCationer, pengelola villa dapat
          mempermudah proses pencatatan reservasi, pengelolaan inventaris,
          hingga pelaporan keuangan. Di sisi lain, pelanggan dapat dengan mudah
          mencari informasi, memesan villa, dan melakukan pembayaran secara
          online dengan cepat dan aman.
        </p>
        <p />
        <p>
          Dengan perkembangan teknologi dan kebutuhan pasar yang semakin
          kompleks, pembuatan sistem reservasi dan manajemen villa
          “StayCationer” diharapkan dapat menjadi langkah inovatif dalam
          mendukung industri pariwisata, khususnya sektor penginapan. Sistem ini
          tidak hanya meningkatkan efisiensi pengelolaan operasional, tetapi
          juga mendukung pengalaman pelanggan yang lebih baik dan lebih
          terintegrasi.
        </p>
      </section>
      <Footer />
    </div>
  );
};
export default TentangKami;
