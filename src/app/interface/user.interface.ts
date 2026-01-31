import { Schema } from "mongoose";

export enum role {
  user = "user",
  admin = "admin",
}
export interface user {
  name: string;
  email: string;
  password: string;
  isAdmin: boolean;
  role: role;
  cart: Schema.Types.ObjectId[];
  wishlist: Schema.Types.ObjectId[];
}
export interface IProduct {
  title: String;
  price: Number;
  image: String;
  description: String;
}

export interface Jwtpaylod {
  userId: string;
  role: role;
}
export interface CartItem {
  productId: string;
  quantity: number;
}
