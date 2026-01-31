import mongoose, { Schema } from "mongoose";

const WishlistSchema = new mongoose.Schema({
  userId: {
    type: Schema.Types.ObjectId,
    ref: "user",
    required: true,
  },
  productId: {
    type: Schema.Types.ObjectId,
    ref: "product",
    required: true,
  },
});

export const WishlistModel = mongoose.model("wishlist", WishlistSchema);
