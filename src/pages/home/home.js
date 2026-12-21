import React, { useEffect, useState } from "react";
import CardVillaList from "../villa/card_villa/card_villalist";
import CardKelebihan from "./card/card_kelebihan";
import CardUlasan from "./card/card_ulasan";
import Navbar from "../navbar/navbar";
import Footer from "../footer/footer";
import { db } from "../../config/firebase";
import { collection, getDocs } from "firebase/firestore";
import { Link } from "react-router-dom";

const ADVANTAGES = [
  {
    title: "Villa Terverifikasi",
    description: "Setiap villa dicek langsung agar sesuai dengan yang kamu lihat di foto.",
  },
  {
    title: "Harga Transparan",
    description: "Tanpa biaya tersembunyi. Harga yang kamu lihat adalah harga yang kamu bayar.",
  },
  {
    title: "Bantuan 24/7",
    description: "Tim kami siap membantu kapan pun kamu butuh, sebelum maupun selama menginap.",
  },
];

const TESTIMONIALS = [
  {
    text: "Prosesnya cepat dan villanya sesuai dengan foto. Liburan keluarga jadi lebih nyaman.",
    author: "Rizky A.",
  },
  {
    text: "Suka banget sama pilihan villanya, view-nya bagus-bagus dan harganya masuk akal.",
    author: "Dinda P.",
  },
  {
    text: "Customer service-nya responsif banget waktu ada kendala check-in.",
    author: "Fahmi S.",
  },
];

const Home = () => {
  const [villas, setVillas] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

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
      } finally {
        setIsLoading(false);
      }
    };

    fetchVillas();
  }, []);

  const listGrid =
    "mx-auto grid max-w-[1100px] grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-6 max-sm:grid-cols-1";
  const section =
    "bg-white px-[clamp(20px,6vw,80px)] py-[clamp(2.5rem,5vw,4rem)]";
  const heading = "mx-auto mb-[2.2rem] max-w-[640px] text-center";
  const headingTitle =
    "mb-2 text-[clamp(1.4rem,3vw,2rem)] text-[#1a2b3c]";

  return (
    <div className="overflow-x-hidden font-segoe leading-[1.6]">
      <Navbar />

      {/* Hero Section */}
      <section className="group relative min-h-[78vh] overflow-hidden text-white max-sm:min-h-[62vh]">
        <div
          className="absolute inset-0 scale-100 bg-cover bg-center bg-no-repeat blur-0 transition-[filter,transform] duration-500 ease-[ease] group-hover:scale-[1.04] group-hover:blur-[8px]"
          style={{
            backgroundImage: `url(${process.env.PUBLIC_URL}/assets/villa1.jpg)`,
          }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(10,30,50,0.55)_0%,rgba(10,30,50,0.3)_55%,rgba(10,30,50,0.15)_100%)]" />
        <div className="relative z-[1] grid min-h-[calc(78vh-4rem)] max-sm:min-h-[calc(62vh-4rem)] max-sm:grid-cols-[minmax(0,1fr)]">
          <div className="flex animate-hero-fade-up flex-col gap-5 rounded-[18px] p-8 max-sm:p-[22px]">
            <div className="flex flex-col gap-3">
              <span className="inline-block text-[0.8rem] font-bold uppercase tracking-[0.12em] text-[#7fd0ff]">
                StayCationer
              </span>
              <h1 className="text-[clamp(1.9rem,4.2vw,3rem)] leading-[1.15]">
                Temukan Villa Idaman Anda
              </h1>
              <p className="text-[clamp(0.95rem,1.4vw,1.05rem)] leading-[1.7] text-[#eef4f9]">
                Rasakan kenyamanan di villa impian Anda. Nikmati pemandangan
                indah, fasilitas lengkap, dan suasana yang menenangkan di
                setiap sudut villa kami.
              </p>
            </div>
            <div className="flex justify-end mt-[300px]">
              <Link to="/daftar-villa" className="no-underline">
                <button className="group/btn inline-flex cursor-pointer items-center gap-[10px] rounded-lg bg-brand px-7 py-[14px] text-base font-semibold text-white shadow-[0_8px_20px_rgba(41,128,185,0.4)] transition duration-200 ease-[ease] hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-[0_12px_26px_rgba(41,128,185,0.5)] active:translate-y-0">
                  Cari Villa Sekarang
                  <span className="transition-transform duration-200 ease-[ease] group-hover/btn:translate-x-1">
                    →
                  </span>
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Pilihan Villa */}
      <section className={section}>
        <div className={heading}>
          <h2 className={headingTitle}>
            Pilihan Villa Terbaik untuk Liburan Tak Terlupakan
          </h2>
          <p className="text-[#667]">
            Beberapa villa favorit tamu kami, dipilih khusus untuk Anda.
          </p>
        </div>

        {isLoading ? (
          <div className={listGrid}>
            {[1, 2, 3].map((placeholder) => (
              <div
                key={placeholder}
                className="h-[280px] animate-shimmer rounded-[10px] bg-[linear-gradient(90deg,#eef1f4_25%,#f7f9fb_37%,#eef1f4_63%)] bg-[length:400%_100%]"
              />
            ))}
          </div>
        ) : villas.length > 0 ? (
          <div className={listGrid}>
            {villas.slice(0, 3).map((villa, index) => (
              <div
                key={villa.id}
                className="animate-card-fade-up"
                style={{ animationDelay: `${index * 0.12}s` }}
              >
                <CardVillaList villa={villa} />
              </div>
            ))}
          </div>
        ) : (
          <p className="py-8 text-center text-[#888]">
            Belum ada villa yang tersedia saat ini.
          </p>
        )}

        <Link to="/daftar-villa">
          <button className="mx-auto mt-[2.2rem] block cursor-pointer rounded-lg bg-brand px-[26px] py-3 text-[0.95rem] font-semibold text-white transition duration-200 ease-[ease] hover:-translate-y-0.5 hover:bg-brand-dark">
            Lihat Semua Villa
          </button>
        </Link>
      </section>

      {/* Kelebihan */}
      <section className="bg-[#f6fafd] px-[clamp(20px,6vw,80px)] py-[clamp(2.5rem,5vw,4rem)]">
        <div className={heading}>
          <h2 className={headingTitle}>Kenapa Memilih StayCationer?</h2>
        </div>
        <div className={listGrid}>
          {ADVANTAGES.map((advantage, index) => (
            <div
              key={advantage.title}
              className="animate-card-fade-up"
              style={{ animationDelay: `${index * 0.12}s` }}
            >
              <CardKelebihan
                title={advantage.title}
                description={advantage.description}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Ulasan */}
      <section className={section}>
        <div className={heading}>
          <h2 className={headingTitle}>Apa Kata Mereka</h2>
        </div>
        <div className={listGrid}>
          {TESTIMONIALS.map((review, index) => (
            <div
              key={review.author}
              className="animate-card-fade-up"
              style={{ animationDelay: `${index * 0.12}s` }}
            >
              <CardUlasan text={review.text} author={review.author} />
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
