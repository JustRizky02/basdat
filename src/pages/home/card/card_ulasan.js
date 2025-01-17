
// CardUlasan.js
import React from "react";
import "../../../css/homecss/card_home_css/card_ulasan_css.css";

const CardUlasan = ({ text, author }) => {
    return (
        <div className="card-ulasan">
            <p>"{text}"</p>
            <h4>- {author}</h4>
        </div>
    );
};
export default CardUlasan;