import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  collection,
  query,
  where,
  onSnapshot,
  deleteDoc,
  doc,
} from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContex";

export interface Car {
  id?: string;
  name: string;
  startDate: string;
  endDate: string;
  image: string;
  price: number;
  wifi: boolean;
  userId: string;
  createdAt?: Date;
}

const MyCarsPage: React.FC = () => {
  const [myCars, setMyCars] = useState<(Car & { id: string })[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate("/");
      return;
    }

    setLoading(true);
    const carsRef = collection(db, "cars");
    const q = query(carsRef, where("userId", "==", user.uid));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const carsList = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as (Car & { id: string })[];

        setMyCars(carsList);
        setLoading(false);
      },
      (error) => {
        console.error("Error fetching cars:", error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [user, navigate]);

  const handleRemove = async (carId: string) => {
    if (window.confirm("Ijara bekor qilishni tasdiqlaysizmi?")) {
      try {
        await deleteDoc(doc(db, "cars", carId));
        setMyCars(myCars.filter((c) => c.id !== carId));
      } catch (error: any) {
        console.error("Error deleting car:", error);
      }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("userId");
    navigate("/");
  };

  // 🔢 Rentlar soni
  const totalCount = myCars.length;

  // 💰 Umumiy narx
  const totalPrice = myCars.reduce((sum, car) => {
    const startDate = new Date(car.startDate);
    const endDate = new Date(car.endDate);
    const days = Math.ceil(
      (endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)
    );
    return sum + car.price * Math.max(days, 1);
  }, 0);

  return (
    <div className="my-cars-container">
      <header className="my-cars-header">
        <div>
          <h1 className="my-cars-title">📋 MY RENTS</h1>
          <p className="total-price">TOTAL: ${totalPrice}</p>
          <h5 className="total-count">
            RENTED CARS: <b className="text-danger">{totalCount}</b>
          </h5>
        </div>
        <div className="header-actions">
          <button className="back-btn" onClick={() => navigate("/cars")}>
            ← BACK
          </button>
          <button className="logout-btn" onClick={handleLogout}>
            EXIT
          </button>
        </div>
      </header>

      {loading ? (
        <div className="loading">Loading...</div>
      ) : myCars.length === 0 ? (
        <div className="no-cars">
          <p>You haven't rented a car yet.</p>
          <button className="browse-btn" onClick={() => navigate("/cars")}>
            Watch Cars
          </button>
        </div>
      ) : (
        <>
          <div className="cars-grid">
            {myCars.map((car) => (
              <div key={car.id} className="car-card">
                <div className="car-image-container">
                  <img src={car.image} alt={car.name} className="car-image" />
                  <div className="car-overlay">
                    <p className="overlay-text">${car.price}/day</p>
                  </div>
                </div>

                <div className="car-content">
                  <h3 className="car-name">{car.name}</h3>

                  <div className="car-details">
                    <p className="detail-item">
                      📅 <span>{car.startDate}</span> -{" "}
                      <span>{car.endDate}</span>
                    </p>
                    <p className="detail-item">
                      💰 <span>${car.price}/day</span>
                    </p>
                    <p className="detail-item">
                      {car.wifi ? "📡 Wi-Fi available ✅" : "No wifi ❌"}
                    </p>
                  </div>

                  <button
                    className="remove-btn"
                    onClick={() => handleRemove(car.id)}
                  >
                    CANCEL
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default MyCarsPage;
