import React from "react";
import "../../css/navbar/navbar.css";
import {Link} from "react-router-dom";

function Navbar() {
    return (
        <nav className="navbar">
            <div className="navbar-logo">StayCationer</div>
            <ul className="navbar-links">
                <ul className="navbar-links">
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
            </ul>
            <div className="navbar-buttons">
                <Link to={'/login'}>
                    <button className="btn btn-outline">Masuk</button>
                </Link>
                <Link to={'/register'}>
                    <button className="btn btn-primary">Daftar</button>
                </Link>
            </div>
        </nav>
    );
}

export default Navbar;