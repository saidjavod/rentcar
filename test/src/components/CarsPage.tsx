import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  collection,
  query,
  where,
  onSnapshot,
  updateDoc,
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

const CarsPage: React.FC = () => {
  const [cars, setCars] = useState<(Car & { id: string })[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterPrice, setFilterPrice] = useState<
    "all" | "low" | "medium" | "high"
  >("all");
  const [filterWifi, setFilterWifi] = useState(false);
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
    const q = query(carsRef, where("userId", "==", "admin"));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const carsList = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as (Car & { id: string })[];

        setCars(carsList);
        setLoading(false);
      },
      (error) => {
        console.error("Error fetching cars:", error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [user, navigate]);

  const handleRent = async (car: Car & { id: string }) => {
    try {
      const carRef = doc(db, "cars", car.id);
      await updateDoc(carRef, {
        userId: user?.uid,
      });

      setCars(cars.filter((c) => c.id !== car.id));
    } catch (error: any) {}
  };

  const filteredCars = cars.filter((car) => {
    const matchesSearch = car.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    let matchesPrice = true;
    if (filterPrice === "low") matchesPrice = car.price <= 50;
    if (filterPrice === "medium")
      matchesPrice = car.price > 50 && car.price <= 150;
    if (filterPrice === "high") matchesPrice = car.price > 150;

    const matchesWifi = !filterWifi || car.wifi;

    return matchesSearch && matchesPrice && matchesWifi;
  });

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("userId");
    navigate("/");
  };

  return (
    <div className="cars-container">
      <header className="cars-header">
        <h1 className="cars-title">🚗 All cars</h1>
        <div className="header-actions">
          <button className="my-cars-btn" onClick={() => navigate("/my-cars")}>
            📋 My Rents
          </button>
          <button className="logout-btn" onClick={handleLogout}>
            BACK
          </button>
        </div>
      </header>

      <div className="search-filters">
        <input
          className="search-input"
          type="text"
          placeholder="Seacrh..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          autoFocus
        />

        <div className="filter-group">
          <label className="filter-label">💰 Price:</label>
          <select
            className="filter-select"
            value={filterPrice}
            onChange={(e) => setFilterPrice(e.target.value as any)}
          >
            <option value="all">All</option>
            <option value="low">Low (-$50)</option>
            <option value="medium">Normal ($50-$150)</option>
            <option value="high">Hight ($150+)</option>
          </select>
        </div>

        <label className="wifi-filter">
          <input
            className="wifi-checkbox"
            type="checkbox"
            checked={filterWifi}
            onChange={(e) => setFilterWifi(e.target.checked)}
          />
          📡 With Wi-Fi
        </label>
      </div>

      {loading ? (
        <div className="loading">Loading...</div>
      ) : filteredCars.length === 0 ? (
        <div className="no-cars">no cars </div>
      ) : (
        <div className="cars-grid">
          {filteredCars.map((car) => (
            <div key={car.id} className="car-card">
              <div className="car-image-container">
                <img src={car.image} alt={car.name} className="car-image" />
                <div className="car-overlay">
                  <p className="overlay-text">${car.price}/kun</p>
                </div>
              </div>

              <div className="car-content">
                <h3 className="car-name">{car.name}</h3>

                <div className="car-details">
                  <p className="detail-item">
                    📅 <span>{car.startDate}</span> - <span>{car.endDate}</span>
                  </p>
                  <p className="detail-item">
                    💰 <span>${car.price}/day</span>
                  </p>
                  {car.wifi ? (
                    <p className="detail-item">📡 Wi-Fi available</p>
                  ) : (
                    <p className="detail-item">🚫 No Wi-Fi</p>
                  )}
                </div>

                <button className="rent-btn" onClick={() => handleRent(car)}>
                  🔑 RENT
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CarsPage;
