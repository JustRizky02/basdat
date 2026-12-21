import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import { auth, db } from "../config/firebase";
import { doc, setDoc } from "firebase/firestore";
import {
  createUserWithEmailAndPassword,
  updateProfile,
  signOut,
} from "firebase/auth";

function Register() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const isPasswordMatch =
      formData.confirmPassword.length > 0 &&
      formData.password === formData.confirmPassword;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    const { name, phone, email, password, confirmPassword } = formData;

    if (!name || !email || !password || !confirmPassword) {
      setError("Semua kolom wajib diisi.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Password tidak cocok.");
      return;
    }

    if (password.length < 6) {
      setError("Password minimal 6 karakter.");
      return;
    }

    setLoading(true);

    try {
      const userCredential = await createUserWithEmailAndPassword(
          auth,
          email,
          password,
      );
      const user = userCredential.user;

      await updateProfile(user, { displayName: name });

      await setDoc(doc(db, "users", user.uid), {
        name,
        phone,
        email,
        role: "user",
        createdAt: new Date(),
      });

      // Logout agar user harus login manual (harus setelah setDoc)
      await signOut(auth);

      navigate("/login", { state: { registered: true } });
    } catch (error) {
      setError(
          error.code === "auth/email-already-in-use"
              ? "Email ini sudah terdaftar."
              : "Terjadi kesalahan. Silakan coba lagi.",
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
      "w-full rounded-lg border-[1.5px] border-[#dfe6ec] py-3 pl-[14px] pr-[14px] mb-[18px] text-base transition-[border-color,box-shadow] duration-200 ease-[ease] focus:outline-none focus:border-[#f39c12] focus:shadow-[0_0_0_3px_rgba(243,156,18,0.15)]";
  const labelClass = "mb-1.5 block text-[0.85rem] font-semibold text-[#444]";
  const toggleClass =
      "absolute right-3 top-[14px] cursor-pointer text-[1.05rem] text-[#90a0ab] transition-colors duration-200 ease-[ease] hover:text-[#f39c12]";
  const confirmStateClass =
      formData.confirmPassword.length > 0
          ? isPasswordMatch
              ? "!border-[#2ecc71]"
              : "!border-[#e74c3c]"
          : "";

  return (
      <div className="flex min-h-screen font-segoe">
        <div
            className="relative flex flex-1 items-end overflow-hidden bg-cover bg-center max-[820px]:hidden"
            style={{
              backgroundImage: `url(${process.env.PUBLIC_URL}/assets/villa1.jpg)`,
            }}
        >
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(50,30,10,0.15)_0%,rgba(40,20,5,0.78)_100%)]" />
          <div className="relative z-[1] animate-slide-in-left p-12 text-white">
          <span className="text-[0.8rem] font-bold uppercase tracking-[0.12em] text-[#ffcf7f]">
            StayCationer
          </span>
            <h2 className="my-[10px] text-[clamp(1.6rem,3vw,2.2rem)]">
              Mulai Liburan Impian Anda
            </h2>
            <p className="max-w-[340px] text-[#fdf3e7]">
              Buat akun untuk mulai menjelajahi dan memesan villa favorit Anda.
            </p>
          </div>
        </div>

        <div className="flex flex-1 items-center justify-center bg-[#f7fafc] p-8 max-[820px]:p-6">
          <div className="w-full max-w-[420px] animate-slide-in-right">
            <h1 className="mb-2 text-[1.8rem] text-[#1a2b3c]">Buat Akun Baru</h1>
            <p className="mb-7 text-[0.95rem] text-[#667]">
              Sudah punya akun?{" "}
              <Link
                  to="/login"
                  className="font-semibold text-[#f39c12] no-underline hover:underline"
              >
                Masuk di sini
              </Link>
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col">
              <div className="flex gap-[14px] max-[480px]:flex-col max-[480px]:gap-0">
                <div className="min-w-0 flex-1">
                  <label className={labelClass} htmlFor="name">
                    Nama Lengkap
                  </label>
                  <input
                      id="name"
                      type="text"
                      placeholder="Nama Anda"
                      className={inputClass}
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <label className={labelClass} htmlFor="phone">
                    Nomor Telepon
                  </label>
                  <input
                      id="phone"
                      type="text"
                      placeholder="08xxxxxxxxxx"
                      className={inputClass}
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                  />
                </div>
              </div>

              <label className={labelClass} htmlFor="email">
                Email
              </label>
              <input
                  id="email"
                  type="email"
                  placeholder="nama@email.com"
                  className={inputClass}
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
              />

              <label className={labelClass} htmlFor="password">
                Password
              </label>
              <div className="relative">
                <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Minimal 6 karakter"
                    className={`${inputClass} !pr-11`}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="new-password"
                    required
                />
                <button
                    type="button"
                    className={toggleClass}
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label="Tampilkan atau sembunyikan password"
                >
                  <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} />
                </button>
              </div>

              <label className={labelClass} htmlFor="confirmPassword">
                Konfirmasi Password
              </label>
              <div className="relative">
                <input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Ulangi password"
                    className={`${inputClass} !pr-11 ${confirmStateClass}`}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    autoComplete="new-password"
                    required
                />
                <button
                    type="button"
                    className={toggleClass}
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    aria-label="Tampilkan atau sembunyikan konfirmasi password"
                >
                  <FontAwesomeIcon
                      icon={showConfirmPassword ? faEyeSlash : faEye}
                  />
                </button>
              </div>

              {error && (
                  <p className="-mt-1.5 mb-4 animate-shake-error rounded-lg bg-[#fdecea] px-3 py-2.5 text-[0.88rem] text-[#d64545]">
                    {error}
                  </p>
              )}

              <button
                  type="submit"
                  className="flex min-h-[46px] w-full cursor-pointer items-center justify-center rounded-lg bg-[#f39c12] p-[13px] text-base font-bold tracking-[0.03em] text-white transition-[background-color,transform] duration-150 ease-[ease] hover:enabled:bg-[#d6870c] active:enabled:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-75"
                  disabled={loading}
              >
                {loading ? (
                    <span className="h-[18px] w-[18px] animate-[spin_0.7s_linear_infinite] rounded-full border-[2.5px] border-white/40 border-t-white" />
                ) : (
                    "DAFTAR"
                )}
              </button>

              <Link
                  to="/"
                  className="mt-5 text-center text-[0.88rem] text-[#778] no-underline transition-colors duration-200 ease-[ease] hover:text-[#f39c12]"
              >
                &larr; Kembali ke halaman utama
              </Link>
            </form>
          </div>
        </div>
      </div>
  );
}

export default Register;