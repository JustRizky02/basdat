import React from "react";
import "../../../css/homecss/card_home_css/card_villa_css.css";
import {Link} from "react-router-dom";

const CardVilla = ({ link,image, name, price }) => {
    return (
        <Link to={link || "#"} className="card">
            <div className="card-villa">
                <div className="image-card">
                    <img src={image} alt={name} />
                </div>
                <div className="content-card">
                    <h3 className="name">{name}</h3>
                    <p className="price">{price}</p>
                </div>
            </div>
        </Link>
    );
};

export default CardVilla;
