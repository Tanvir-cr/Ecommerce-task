import { NextFunction, Request, Response } from "express";
import { CartModel } from "../model/cart.model";
import { JwtPayload } from "jsonwebtoken";

export async function addToCart(req: Request, res: Response, next: NextFunction) {
  try {
    const {userId} = req.user as JwtPayload;
    const {product, quantity = 1 } = req.body;
    const existingItem = await CartModel.findOne({ userId, product });
    if (existingItem) {
     throw new Error("alrady excite");
    }
    const newItem =await CartModel.create({ userId, product, quantity });
    res.status(201).json(newItem);
  } catch (error: any) {
    next(error);
    res.status(400).json({ message: error.message });
  }
}

export async function removeFromCart(req: Request, res: Response, next: NextFunction) {
  try {
    const { userId, productId } = req.body;
    const item = await CartModel.findOneAndDelete({ userId, produc: productId });
    if (!item) {
      return res.status(404).json({ message: "Item not foun in cart" });
    }
    res.status(200).json({ message: "Item removed from cart" });
  } catch (error: any) {
    next(error);
    res.status(400).json({ message: error.message });
  }
}

export async function getCart(req: Request, res: Response, next: NextFunction) {
  try {
    const { userId } = req.params;
    const cartItems = await CartModel.find({ userId }).populate("productId");
    res.status(200).json(cartItems);
  } catch (error: any) {
    next(error);
    res.status(400).json({ message: error.message });
  }
}
