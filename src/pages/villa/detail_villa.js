import React, { useEffect, useState } from "react";
import { db } from "../../config/firebase";
import "../../css/villacss/detail_villa.css";
import Footer from "../footer/footer";
import Navbar from "../navbar/navbar";
import { useAuth } from "../../context/authContext";
import { addDoc, collection, doc, getDoc } from "firebase/firestore";
import { useNavigate, useParams } from "react-router-dom";

const DetailVilla = () => {
  const { id } = useParams();
  const [villa, setVilla] = useState(null);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [mainImage, setMainImage] = useState(""); // Gambar utama
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const [checkinDate, setCheckinDate] = useState("");
  const [checkoutDate, setCheckoutDate] = useState("");
  const [notes, setNotes] = useState("");
  const [price, setPrice] = useState(0);

  useEffect(() => {
    if (!loading) {
      if (!user) {
        navigate("/login");
      }
    }
  }, [loading, user, navigate]);

  const handleThumbnailClick = (imageSrc) => {
    setMainImage(imageSrc);
  };

  useEffect(() => {
    const fetchVilla = async () => {
      try {
        const villaDoc = await getDoc(doc(db, "villas", id));
        if (villaDoc.exists()) {
          const villaData = { id: villaDoc.id, ...villaDoc.data() };
          setVilla(villaData);
          setMainImage(villaData.images[0]); // Setel gambar utama dari gambar pertama
        } else {
          console.error("Villa tidak ditemukan");
        }
      } catch (error) {
        console.error("Error fetching villa: ", error);
      }
    };

    fetchVilla();
  }, [id]);

  useEffect(() => {
    if (checkinDate && checkoutDate && villa) {
      const checkin = new Date(checkinDate);
      const checkout = new Date(checkoutDate);
      const diffTime = checkout - checkin;
      const diffDays = diffTime / (1000 * 3600 * 24);
      setPrice(villa.price_per_night * diffDays);
    }
  }, [checkinDate, checkoutDate, villa]);

  if (!villa) {
    return (
      <p style={{ textAlign: "center", color: "gray", marginTop: "1.5rem" }}>
        Loading villa details...
      </p>
    );
  }

  const handleReservationSubmit = async (e) => {
    e.preventDefault();

    try {
      await addDoc(collection(db, "reservations"), {
        userId: user.uid,
        userName: user.displayName,
        villaId: villa.id,
        villaName: villa.name,
        checkinDate,
        checkoutDate,
        price,
        notes,
        status: "Pending",
        createdAt: new Date(),
      });

      navigate("/");
      alert("Reservation created successfully!");
    } catch (error) {
      console.error("Error creating reservation: ", error);
    }
  };

  const handleCheckinDateChange = (e) => {
    setCheckinDate(e.target.value);
    if (checkoutDate && new Date(e.target.value) >= new Date(checkoutDate)) {
      setCheckoutDate("");
      alert("Check-in date must be before check-out date.");
    }
  };

  const handleCheckoutDateChange = (e) => {
    if (new Date(e.target.value) <= new Date(checkinDate)) {
      alert("Check-out date must be after check-in date.");
    } else {
      setCheckoutDate(e.target.value);
    }
  };

  return (
    <div>
      <Navbar />
      <div className="villa-detail-container justify-center">
        <div className="villa-main-content">
          <div className="villa-images">
            {/* Gambar utama */}
            <img src={mainImage} alt="Villa" className="villa-main-image" />
            {/* Thumbnail */}
            <div className="villa-thumbnail">
              {villa.images.map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt={`Thumbnail ${index + 1}`}
                  className="villa-thumb"
                  onClick={() => handleThumbnailClick(image)} // Event handler
                />
              ))}
            </div>
            <div className="villa-description1">
              <h3>{villa.name}</h3>
              <p>{villa.description}</p>
            </div>
          </div>
          {/* Konten Tambahan di Bawah */}
          <div className="villa-additional-content">
            <div className="villa-description2">
              <h3>Lokasi</h3>
              <p>{villa.location}</p>
            </div>
            <div className="villa-description2">
              <h3>Kapasitas</h3>
              <p>{villa.capacity}</p>
            </div>
            <div className="villa-description2">
              <h3>Harga Per Malam</h3>
              <p>Rp. {villa.price_per_night.toLocaleString("id-ID")}</p>
            </div>
            <div className="villa-facilities">
              <div className="facility">
                <span>Fasilitas</span>
                <ul>
                  {villa.amenities.map((amenity, index) => (
                    <li key={index}>{amenity}</li>
                  ))}
                </ul>
              </div>
            </div>

            <button
              onClick={() => setIsPopupOpen(true)}
              className="reservation-btn"
            >
              Reservasi
            </button>
          </div>
        </div>
      </div>

      {/* Popup */}
      {isPopupOpen && (
        <div className="popup-overlay">
          <div className="popup-content">
            <form onSubmit={handleReservationSubmit}>
              <h2>Reservation Form</h2>
              <p>{villa.name}</p>
              <p className="alamat">{villa.location}</p>
              <p>Harga Per Malam: Rp. {villa.price_per_night}</p>

              {/* Form Row: Check-in Date */}
              <div className="popup-form-row">
                <label>Check-in Date</label>
                <input
                  type="date"
                  onChange={handleCheckinDateChange}
                  id="checkinDate"
                  value={checkinDate}
                  required
                />
              </div>

              {/* Form Row: Check-out Date */}
              <div className="popup-form-row">
                <label>Check-out Date</label>
                <input
                  type="date"
                  id="checkoutDate"
                  value={checkoutDate}
                  onChange={handleCheckoutDateChange}
                  required
                />
              </div>

              {/* Form Row: Notes */}
              <div className="popup-form-row">
                <label>Notes (Optional)</label>
                <textarea
                  id="notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Additional requests or notes"
                ></textarea>
              </div>

              {/* Total Price */}
              <p>Total Price: Rp. {price}</p>

              {/* Buttons */}
              <div className="popup-buttons">
                <button
                  className="close-btn"
                  type="submit"
                  onClick={() => setIsPopupOpen(false)}
                >
                  Close
                </button>
                <button className="reserve-btn">Reserve Now</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default DetailVilla;
