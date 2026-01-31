import mongoose, { Schema } from "mongoose";
import bcrypt from "bcrypt";
import { user } from "../interface/user.interface";

const UserRejister = new mongoose.Schema<user>({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    role: {
        type: String,
    },
    cart: [{
        type: Schema.Types.ObjectId,
        ref: "cart",
    }],
    wishlist: [{
        type: Schema.Types.ObjectId,
        ref: "wishlist",
    }],
});
UserRejister.pre("save", async function () {
    if (!this.isModified("password")) return;
    this.password = await bcrypt.hash(this.password, 10);
});
export const UserModel = mongoose.model<user>("user", UserRejister);