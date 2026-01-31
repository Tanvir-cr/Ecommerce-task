import mongoose from "mongoose";
import { IProduct } from "../interface/user.interface";

const SaleProduct = new mongoose.Schema<IProduct>({
    title: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    image: {
        type: String,
    },
    description: {
        type: String,
    }
})
export const product = mongoose.model<IProduct>("product", SaleProduct);