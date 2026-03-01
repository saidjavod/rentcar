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

export interface User {
  uid: string;
  email: string;
  token: string;
}

export interface Rental {
  id?: string;
  carId: string;
  userId: string;
  startDate: string;
  endDate: string;
  totalPrice: number;
}
