import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../config/firebase";
import { doc, getDoc } from "firebase/firestore";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";

const inputClass =
  "w-full py-3 pl-[14px] pr-[14px] mb-[18px] border-[1.5px] border-[#dfe6ec] rounded-lg text-base transition-[border-color,box-shadow] duration-200 ease-[ease] focus:outline-none focus:border-brand focus:shadow-[0_0_0_3px_rgba(41,128,185,0.15)]";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (!email || !password) {
      setError("Email dan password harus diisi.");
      return;
    }

    setLoading(true);

    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password,
      );
      const user = userCredential.user;

      const userDoc = await getDoc(doc(db, "users", user.uid));
      if (!userDoc.exists()) {
        setError("User tidak ditemukan di database.");
        return;
      }

      const userData = userDoc.data();
      if (!userData.role) {
        setError("Role tidak ditentukan untuk user ini.");
        return;
      }

      if (userData.role === "admin") {
        navigate("/admin/dashboard");
      } else {
        navigate("/");
      }
    } catch (error) {
      setError("Email atau password salah. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen font-segoe">
      <div
        className="relative flex flex-1 items-end overflow-hidden bg-cover bg-center max-[820px]:hidden"
        style={{
          backgroundImage: `url(${process.env.PUBLIC_URL}/assets/villa1.jpg)`,
        }}
      >
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,30,50,0.15)_0%,rgba(10,30,50,0.75)_100%)]" />
        <div className="relative z-[1] animate-slide-in-left p-12 text-white">
          <span className="text-[0.8rem] font-bold uppercase tracking-[0.12em] text-[#7fd0ff]">
            StayCationer
          </span>
          <h2 className="my-[10px] text-[clamp(1.6rem,3vw,2.2rem)]">
            Selamat Datang Kembali
          </h2>
          <p className="max-w-[340px] text-[#eef4f9]">
            Masuk untuk melanjutkan pencarian villa impian Anda.
          </p>
        </div>
      </div>

      <div className="flex flex-1 items-center justify-center bg-[#f7fafc] p-8 max-[820px]:p-6">
        <div className="w-full max-w-[380px] animate-slide-in-right">
          <h1 className="mb-2 text-[1.8rem] text-[#1a2b3c]">
            Masuk ke Akun Anda
          </h1>
          <p className="mb-7 text-[0.95rem] text-[#667]">
            Belum punya akun?{" "}
            <Link
              to="/register"
              className="font-semibold text-brand no-underline hover:underline"
            >
              Daftar di sini
            </Link>
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col">
            <label
              className="mb-1.5 text-[0.85rem] font-semibold text-[#444]"
              htmlFor="email"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="nama@email.com"
              className={inputClass}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label
              className="mb-1.5 text-[0.85rem] font-semibold text-[#444]"
              htmlFor="password"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Masukkan password"
                className={`${inputClass} !pr-11`}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="absolute right-3 top-[14px] cursor-pointer text-[1.05rem] text-[#90a0ab] transition-colors duration-200 ease-[ease] hover:text-brand"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label="Tampilkan atau sembunyikan password"
              >
                <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} />
              </button>
            </div>

            {error && (
              <p className="-mt-1.5 mb-4 animate-shake-error rounded-lg bg-[#fdecea] px-3 py-2.5 text-[0.88rem] text-[#d64545]">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="flex min-h-[46px] w-full cursor-pointer items-center justify-center rounded-lg bg-brand p-[13px] text-base font-bold tracking-[0.03em] text-white transition-[background-color,transform] duration-150 ease-[ease] hover:enabled:bg-brand-dark active:enabled:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-75"
              disabled={loading}
            >
              {loading ? (
                <span className="h-[18px] w-[18px] animate-[spin_0.7s_linear_infinite] rounded-full border-[2.5px] border-white/40 border-t-white" />
              ) : (
                "MASUK"
              )}
            </button>

            <Link
              to="/"
              className="mt-5 text-center text-[0.88rem] text-[#778] no-underline transition-colors duration-200 ease-[ease] hover:text-brand"
            >
              &larr; Kembali ke halaman utama
            </Link>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
