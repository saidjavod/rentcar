import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase";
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

const AdminPage: React.FC = () => {
  const [car, setCar] = useState<Car>({
    name: "",
    startDate: "",
    endDate: "",
    image: "",
    price: 0,
    wifi: false,
    userId: "admin",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleAddCar = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !car.name ||
      !car.startDate ||
      !car.endDate ||
      !car.image ||
      !car.price
    ) {
      alert("Barcha maydonlarni to'ldiring!");
      return;
    }

    if (new Date(car.startDate) >= new Date(car.endDate)) {
      return;
    }

    setLoading(true);
    try {
      await addDoc(collection(db, "cars"), {
        name: car.name,
        startDate: car.startDate,
        endDate: car.endDate,
        image: car.image,
        price: Number(car.price),
        wifi: car.wifi,
        userId: "admin",
        createdAt: new Date(),
      });

      setSuccess("Mashina muvaffaqiyatli qo'shildi! ✅");
      setCar({
        name: "",
        startDate: "",
        endDate: "",
        image: "",
        price: 0,
        wifi: false,
        userId: "admin",
      });

      setTimeout(() => setSuccess(""), 3000);
    } catch (error: any) {
      alert("Xato: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("userId");
    navigate("/");
  };

  return (
    <div className="admin-container">
      <div className="admin-header">
        <h1 className="admin-title">🔐 Admin Page</h1>
        <button className="logout-btn" onClick={handleLogout}>
          EXIT
        </button>
      </div>

      <div className="admin-content">
        <form className="admin-form" onSubmit={handleAddCar}>
          <h2 className="form-title">ADD NEW CAR</h2>

          <div className="form-group">
            <label className="form-label">Car name</label>
            <input
              className="form-input"
              type="text"
              placeholder="car name"
              value={car.name}
              onChange={(e) => setCar({ ...car, name: e.target.value })}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Time:From</label>
              <input
                className="form-input"
                type="date"
                value={car.startDate}
                onChange={(e) => setCar({ ...car, startDate: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Time: To</label>
              <input
                className="form-input"
                type="date"
                value={car.endDate}
                onChange={(e) => setCar({ ...car, endDate: e.target.value })}
                min={car.startDate}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Image URL</label>
            <input
              className="form-input"
              type="text"
              placeholder="https://example.com/image.jpg"
              value={car.image}
              onChange={(e) => setCar({ ...car, image: e.target.value })}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">price per day ($)</label>
              <input
                className="form-input"
                type="number"
                placeholder="100"
                value={car.price}
                onChange={(e) =>
                  setCar({ ...car, price: Number(e.target.value) })
                }
                required
                min="0"
              />
            </div>

            <div className="form-group checkbox-group">
              <label className="checkbox-label">
                <input
                  className="checkbox-input"
                  type="checkbox"
                  checked={car.wifi}
                  onChange={(e) => setCar({ ...car, wifi: e.target.checked })}
                />
                Wi-Fi is available
              </label>
            </div>
          </div>

          {success && <div className="success-message">{success}</div>}

          <button className="add-btn" type="submit" disabled={loading}>
            {loading ? "Loadning..." : "+ Add Car"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminPage;
