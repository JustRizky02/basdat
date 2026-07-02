import React, { useEffect, useState } from "react";
import "../../css/homecss/home.css";
import CardVillaList from "../villa/card_villa/card_villalist"; // Gunakan komponen villa list
import Navbar from "../navbar/navbar";
import Footer from "../footer/footer";
import { db } from "../../config/firebase";
import { collection, getDocs } from "firebase/firestore";

const Home = () => {
  const [villas, setVillas] = useState([]);

  useEffect(() => {
    const fetchVillas = async () => {
      try {
        const villasCollection = collection(db, "villas");
        const villaSnapshot = await getDocs(villasCollection);
        const villaList = villaSnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setVillas(villaList);
      } catch (error) {
        console.error("Error fetching villas: ", error);
      }
    };

    fetchVillas();
  }, []);

  return (
    <div className="home-container">
      <Navbar />
      {/* Hero Section */}
      <section className="hero">
        <h1>Temukan Villa Idaman Anda</h1>
        <p>
          Rasakan kenyamanan di Villa Impian Anda! Nikmati pemandangan indah,
        </p>
        <p>
          fasilitas lengkap, dan suasana yang menenangkan di setiap sudut villa
          kami.
        </p>
        <button className="button-cari">Cari Villa Sekarang</button>
      </section>

      {/* Pilihan Villa */}
      <section className="villa-section">
        <h2>Pilihan Villa Terbaik untuk Liburan Tak Terlupakan</h2>
        <div className="villa-list">
          {villas.slice(0, 3).map((villa) => (
            <CardVillaList key={villa.id} villa={villa} />
          ))}
        </div>
        <button className="button-lihat-semua">Lihat Semua Villa</button>
      </section>

      {/* Section tambahan */}
      <Footer />
    </div>
  );
};

export default Home;
