import React from "react";
import "../css/login.css";
import { Link } from "react-router-dom";

function Login() {
    return (
        <div className="login-container">
            <h1 className="welcome-text">WELCOME</h1>
            <form className="login-form">
                <input
                    type="email"
                    placeholder="Enter your Email"
                    className="input-field"
                />
                <input
                    type="password"
                    placeholder="Enter your password"
                    className="input-field"
                />
                <button type="submit" className="login-button">
                    LOGIN
                </button>
                <Link to="/register" className="register-link">
                    Belum punya akun? Silahkan disini.
                </Link>
                <Link to="/" className="backtohome-link">
                    Kembali ke halaman utama
                </Link>
            </form>
        </div>
    );
}

export default Login;
