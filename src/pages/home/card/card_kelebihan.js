
// CardKelebihan.js
import React from "react";
import "../../../css/homecss/card_home_css/card_kelebihan_css.css";

const CardKelebihan = ({ title, description }) => {
    return (
        <div className="card-kelebihan">
            <h3>{title}</h3>
            <p>{description}</p>
        </div>
    );
};

export default CardKelebihan;