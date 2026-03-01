import React from "react";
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

interface CarCardProps {
  car: Car & { id: string };
  onRent: (car: Car & { id: string }) => void;
  isRented?: boolean;
  onRemove?: (carId: string) => void;
}

const CarCard: React.FC<CarCardProps> = ({
  car,
  onRent,
  isRented,
  onRemove,
}) => {
  const startDate = new Date(car.startDate);
  const endDate = new Date(car.endDate);
  const days = Math.ceil(
    (endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)
  );
  const totalPrice = car.price * Math.max(days, 1);

  return (
    <div className="car-card">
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
            📅 <span>{car.startDate}</span> - <span>{car.endDate}</span>
          </p>
          <p className="detail-item">
            ⏱️ <span>{Math.max(days, 1)} day</span>
          </p>
          <p className="detail-item">
            💰 <span>Total: ${totalPrice}</span>
          </p>
          {car.wifi && <p className="detail-item">📡 Wi-Fi available</p>}
        </div>

        <div className="car-actions">
          {isRented ? (
            <button className="remove-btn" onClick={() => onRemove?.(car.id)}>
              ❌ Cancel rent
            </button>
          ) : (
            <button className="rent-btn" onClick={() => onRent(car)}>
              🔑 Rent Car
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default CarCard;
