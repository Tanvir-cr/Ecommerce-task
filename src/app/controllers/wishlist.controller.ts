import { NextFunction, Request, Response } from "express";
import { WishlistModel } from "../model/wishlist.model";

export async function addToWishlist(req: Request, res: Response, next: NextFunction) {
  try {
    const { userId, productId } = req.body;
    const existingItem = await WishlistModel.findOne({ userId, productId });
    if (existingItem) {
      return res.status(200).json({ message: "Item already in wishlist" });
    }
    const newItem = new WishlistModel({ userId, productId });
    await newItem.save();
    res.status(201).json(newItem);
  } catch (error: any) {
    next(error);
    res.status(400).json({ message: error.message });
  }
}

export async function removeFromWishlist(req: Request, res: Response, next: NextFunction) {
  try {
    const { userId, productId } = req.body;
    const item = await WishlistModel.findOneAndDelete({ userId, productId });
    if (!item) {
      return res.status(404).json({ message: "Item not found in wishlist" });
    }
    res.status(200).json({ message: "Item removed from wishlist" });
  } catch (error: any) {
    next(error);
    res.status(400).json({ message: error.message });
  }
}

export async function getWishlist(req: Request, res: Response, next: NextFunction) {
  try {
    const { userId } = req.params;
    const wishlistItems = await WishlistModel.find({ userId }).populate("productId");
    res.status(200).json(wishlistItems);
  } catch (error: any) {
    next(error);
    res.status(400).json({ message: error.message });
  }
}
