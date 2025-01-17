import React, { useState } from "react";
import "../../css/navbar/navbar_afterlogin.css";
import { Link } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";

function Navbar_AfterLogin() {
    const [isPopupVisible, setIsPopupVisible] = useState(false);

    const togglePopup = () => {
        setIsPopupVisible(!isPopupVisible);
    };

    const userName = "AZKA  MAULANA"; // Ganti dengan data pengguna yang dinamis jika diperlukan

    return (
        <nav className="navbar-container">
            <div className="navbar-logo">StayCationer</div>
            <ul className="navbar-menu">
                <li>
                    <Link to="/">Beranda</Link>
                </li>
                <li>
                    <Link to="/List">Villa</Link>
                </li>
                <li>
                    <Link to="/Tentangkami">Tentang Kami</Link>
                </li>
                <li>
                    <Link to="/Bantuan">Bantuan</Link>
                </li>
            </ul>
            <div className="navbar-profile">
                <span className="profile-name">{userName}</span> {/* Nama pengguna */}
                {isPopupVisible && (
                    <div className="profile-popup">
                        <p>{userName}</p>
                        <p>Email: user@example.com</p>
                        <button className="logout-btn">Keluar</button>
                    </div>
                )}
                <FaUserCircle
                    size={28}
                    className="profile-icon"
                    onClick={togglePopup}
                />

            </div>
        </nav>
    );
}

export default Navbar_AfterLogin;
