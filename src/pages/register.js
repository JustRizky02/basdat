import React from "react";
import "../css/register.css";
import {Link} from "react-router-dom";

function Register() {
    return (
        <div className="register-container">
            <h1 className="welcome-text">REGISTER</h1>
            <form className="register-form">
                <input
                    type="text"
                    placeholder="Enter your username"
                    className="input-field"
                />
                <input
                    type="email"
                    placeholder="Enter your email"
                    className="input-field"
                />
                <input
                    type="password"
                    placeholder="Enter your password"
                    className="input-field"
                />
                <select className="input-field">
                    <option value="">Select your gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                </select>
                <input
                    type="date"
                    className="input-field"
                    placeholder="Enter your birth date"
                />
                <Link to={`/`}>
                <button type="submit" className="register-button">
                    SUBMIT
                </button>
                </Link>
            </form>
        </div>
    );
}

export default Register;
