import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../navbar/navbar";
import Footer from "../footer/footer";

const FEATURES = [
  {
    title: "Reservasi Mudah",
    description:
      "Cari villa, lihat informasi lengkap, dan pesan dengan cepat tanpa proses yang berbelit.",
    icon: "M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5",
  },
  {
    title: "Manajemen Terpadu",
    description:
      "Pencatatan reservasi, pengelolaan inventaris, hingga pelaporan keuangan dalam satu platform.",
    icon: "M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z",
  },
  {
    title: "Pembayaran Aman",
    description: "Lakukan pembayaran secara online dengan cepat dan aman.",
    icon: "M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z",
  },
];

const PARAGRAPHS = [
  "Pariwisata merupakan salah satu sektor yang terus berkembang pesat, terutama dengan meningkatnya minat masyarakat terhadap konsep liburan yang lebih personal dan eksklusif. Salah satu tren yang semakin diminati adalah staycation, yaitu kegiatan berlibur tanpa perlu bepergian jauh, dengan tujuan menikmati suasana nyaman di penginapan seperti villa, resort, atau akomodasi lainnya. Dalam konteks ini, pengelolaan villa menjadi salah satu aspek penting yang menentukan kualitas pengalaman staycation bagi wisatawan.",
  "Meskipun permintaan terhadap penginapan villa terus meningkat, masih banyak pengelola villa yang menggunakan sistem manual dalam hal reservasi, pengelolaan data pelanggan, dan manajemen operasional. Sistem manual ini rentan terhadap kesalahan, seperti overbooking, kehilangan data pelanggan, hingga kesalahan penghitungan biaya, yang pada akhirnya dapat menurunkan tingkat kepuasan pelanggan. Selain itu, calon pelanggan seringkali menghadapi kendala dalam mencari informasi lengkap, seperti ketersediaan villa, fasilitas yang disediakan, hingga proses reservasi yang tidak efisien.",
  "“StayCationer” hadir sebagai solusi digital yang dirancang untuk mengatasi permasalahan tersebut. Sistem ini merupakan platform berbasis web yang mengintegrasikan fungsi reservasi dan manajemen villa dalam satu kesatuan. Dengan StayCationer, pengelola villa dapat mempermudah proses pencatatan reservasi, pengelolaan inventaris, hingga pelaporan keuangan. Di sisi lain, pelanggan dapat dengan mudah mencari informasi, memesan villa, dan melakukan pembayaran secara online dengan cepat dan aman.",
  "Dengan perkembangan teknologi dan kebutuhan pasar yang semakin kompleks, pembuatan sistem reservasi dan manajemen villa “StayCationer” diharapkan dapat menjadi langkah inovatif dalam mendukung industri pariwisata, khususnya sektor penginapan. Sistem ini tidak hanya meningkatkan efisiensi pengelolaan operasional, tetapi juga mendukung pengalaman pelanggan yang lebih baik dan lebih terintegrasi.",
];

// Memunculkan elemen dengan animasi saat masuk ke layar.
const Reveal = ({ children, delay = 0, className = "" }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-[opacity,transform] duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
        visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
};

const TentangKami = () => {
  return (
    <div className="overflow-x-hidden bg-white font-segoe leading-[1.6]">
      <Navbar />

      {/* Hero */}
      <section className="relative flex min-h-[72vh] items-center overflow-hidden text-white max-sm:min-h-[64vh]">
        <div
          className="absolute inset-0 animate-ken-burns bg-cover bg-center bg-no-repeat motion-reduce:animate-none"
          style={{
            backgroundImage: `url(${process.env.PUBLIC_URL}/assets/villa1.jpg)`,
          }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(10,30,50,0.8)_0%,rgba(10,30,50,0.5)_55%,rgba(10,30,50,0.3)_100%)]" />

        {/* Ornamen melayang */}
        <div className="pointer-events-none absolute -right-[10vw] top-[8%] h-[38vw] max-h-[420px] w-[38vw] max-w-[420px] animate-float rounded-full bg-brand/30 blur-3xl motion-reduce:animate-none" />
        <div className="pointer-events-none absolute -left-[8vw] bottom-[6%] h-[26vw] max-h-[300px] w-[26vw] max-w-[300px] animate-float rounded-full bg-[#7fd0ff]/20 blur-3xl [animation-delay:-4s] motion-reduce:animate-none" />

        <div className="relative z-[1] mx-auto w-full max-w-[1100px] px-[clamp(20px,6vw,80px)] pb-[clamp(5rem,12vw,8rem)] pt-[clamp(3rem,8vw,6rem)]">
          <span
            className="inline-block animate-hero-fade-up rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-[0.75rem] font-bold uppercase tracking-[0.14em] text-[#7fd0ff] backdrop-blur-sm motion-reduce:animate-none"
          >
            StayCationer
          </span>
          <h1
            className="mt-4 animate-hero-fade-up text-[clamp(2.2rem,6vw,4rem)] font-bold leading-[1.1] motion-reduce:animate-none"
            style={{ animationDelay: "0.12s" }}
          >
            Tentang Kami
          </h1>
          <div className="mb-6 mt-4 h-1 w-20 animate-grow-bar rounded-full bg-[linear-gradient(90deg,#7fd0ff,#2980b9)] motion-reduce:animate-none" />
          <p
            className="max-w-[640px] animate-hero-fade-up text-[clamp(1rem,1.6vw,1.15rem)] leading-[1.8] text-[#eef4f9] motion-reduce:animate-none"
            style={{ animationDelay: "0.28s" }}
          >
            Selamat datang di StayCationer, platform reservasi villa terbaik
            yang dirancang untuk membantu Anda menemukan dan memesan villa
            impian dengan mudah dan nyaman.
          </p>
          <p
            className="mt-4 max-w-[640px] animate-hero-fade-up text-[clamp(1rem,1.6vw,1.15rem)] leading-[1.8] text-[#eef4f9] motion-reduce:animate-none"
            style={{ animationDelay: "0.42s" }}
          >
            Kami percaya bahwa liburan yang sempurna dimulai dari tempat
            menginap yang istimewa, dan itulah mengapa kami hadir untuk
            memberikan solusi terbaik bagi perjalanan Anda.
          </p>
        </div>

        {/* Lengkung pembatas */}
        <svg
          className="absolute -bottom-px left-0 h-[clamp(40px,7vw,90px)] w-full"
          viewBox="0 0 1440 90"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0,60 C240,100 480,10 720,40 C960,70 1200,100 1440,50 L1440,90 L0,90 Z" fill="#fff" />
        </svg>
      </section>

      {/* Nilai utama */}
      <section className="relative z-[2] -mt-15 px-[clamp(20px,6vw,80px)] pb-[clamp(2.5rem,5vw,4rem)]">
        <div className="mx-auto grid max-w-[1100px] grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-6">
          {FEATURES.map((feature, index) => (
            <Reveal key={feature.title} delay={index * 120} className="h-full">
              <div className="group h-full rounded-2xl border border-[#e1edf7] bg-white p-7 shadow-[0_8px_24px_rgba(20,60,90,0.08)] transition-[transform,box-shadow,border-color] duration-300 ease-[ease] hover:-translate-y-2 hover:border-brand/40 hover:shadow-[0_18px_40px_rgba(20,60,90,0.16)]">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#eaf4fb] text-brand transition-[background-color,color,transform] duration-300 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-brand group-hover:text-white">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-6 w-6"
                    aria-hidden="true"
                  >
                    <path d={feature.icon} />
                  </svg>
                </div>
                <h3 className="mb-2 text-[1.1rem] font-semibold text-[#1a2b3c]">
                  {feature.title}
                </h3>
                <p className="text-[0.95rem] text-[#5a6b78]">
                  {feature.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Deskripsi */}
      <section className="bg-[linear-gradient(180deg,#ffffff_0%,#f6fafd_100%)] px-[clamp(20px,6vw,80px)] py-[clamp(2.5rem,6vw,5rem)]">
        <div className="mx-auto grid max-w-[1100px] gap-10 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-16">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <span className="text-[0.8rem] font-bold uppercase tracking-[0.12em] text-brand">
                StayCationer
              </span>
              <h2 className="mt-2 text-[clamp(1.8rem,4vw,2.4rem)] font-bold leading-[1.15] text-[#1a2b3c]">
                Deskripsi
              </h2>
              <div className="mt-4 h-1 w-14 rounded-full bg-[linear-gradient(90deg,#2980b9,#7fd0ff)]" />
            </div>
          </Reveal>

          <div className="relative border-l-2 border-[#dbeaf5] pl-6 sm:pl-8">
            {PARAGRAPHS.map((text, index) => (
              <Reveal key={index} delay={index * 80} className="relative pb-9 last:pb-0">
                <span className="absolute -left-[33px] top-2 h-4 w-4 rounded-full bg-brand ring-4 ring-[#f6fafd] sm:-left-[41px]" />
                <p
                  className={
                    index === 0
                      ? "text-[1.08rem] leading-[1.9] text-[#1a2b3c]"
                      : "text-base leading-[1.9] text-[#4a5b68]"
                  }
                >
                  {text}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-[clamp(20px,6vw,80px)] pb-[clamp(2.5rem,6vw,5rem)]">
        <Reveal>
          <div className="relative mx-auto max-w-[1100px] overflow-hidden rounded-3xl bg-[linear-gradient(135deg,#2980b9_0%,#1c6ea4_60%,#154f78_100%)] px-[clamp(24px,5vw,56px)] py-[clamp(2rem,5vw,3.5rem)] text-center text-white shadow-[0_20px_50px_rgba(41,128,185,0.35)]">
            <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 animate-float rounded-full bg-white/10 motion-reduce:animate-none" />
            <div className="pointer-events-none absolute -bottom-12 -left-8 h-36 w-36 animate-float rounded-full bg-white/10 [animation-delay:-3s] motion-reduce:animate-none" />
            <h2 className="relative text-[clamp(1.4rem,3vw,2rem)] font-bold">
              Siap menemukan villa impian Anda?
            </h2>
            <p className="relative mx-auto mb-6 mt-2 max-w-[520px] text-[#eef4f9]">
              Jelajahi pilihan villa terbaik kami dan mulai rencanakan liburan
              Anda.
            </p>
            <Link
              to="/daftar-villa"
              className="group/cta relative inline-flex items-center gap-2.5 rounded-lg bg-white px-7 py-3.5 font-semibold text-brand no-underline shadow-[0_8px_20px_rgba(0,0,0,0.15)] transition-[transform,box-shadow] duration-200 ease-[ease] hover:-translate-y-0.5 hover:shadow-[0_12px_26px_rgba(0,0,0,0.22)]"
            >
              Lihat Daftar Villa
              <span className="transition-transform duration-200 ease-[ease] group-hover/cta:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </Reveal>
      </section>

      <Footer />
    </div>
  );
};

export default TentangKami;
