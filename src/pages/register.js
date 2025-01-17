import React, { useState } from "react";
import "../css/register.css";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";

function Register() {
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const isPasswordMatch = confirmPassword.length > 0 && password === confirmPassword;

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
                    type="text"
                    placeholder="Enter your Phone Number"
                    className="input-field"
                />
                <input
                    type="email"
                    placeholder="Enter your email"
                    className="input-field"
                />

                {/* Password Input */}
                <div className="password-container">
                    <input
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter your password"
                        className="input-field"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <button
                        type="button"
                        className="toggle-password"
                        onClick={() => setShowPassword(!showPassword)}
                    >
                        <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} />
                    </button>
                </div>

                {/* Confirm Password Input */}
                <div className="password-container">
                    <input
                        type={showConfirmPassword ? "text" : "password"}
                        placeholder="Confirm your password"
                        className={`input-field ${
                            confirmPassword.length > 0
                                ? isPasswordMatch
                                    ? "input-valid"
                                    : "input-invalid"
                                : ""
                        }`}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                    />
                    <button
                        type="button"
                        className="toggle-password"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    >
                        <FontAwesomeIcon icon={showConfirmPassword ? faEyeSlash : faEye} />
                    </button>
                </div>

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
