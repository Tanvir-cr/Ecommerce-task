import { NextFunction, Request, Response } from "express";
import Stripe from "stripe";
import { stripe } from "../utilities/stripe.config";
import { product } from "../model/products.model";
import { JwtPayload } from "jsonwebtoken";
import { CartModel } from "../model/cart.model";

export async function createCheckoutSession(req: Request, res: Response, next: NextFunction) {
  try {
    const { product, quantity } = req.body;
    const { userId } = req.user as JwtPayload;
 
    if (!product || !quantity) {
      return res.status(400).json({ message: "Product ID and quantity are required" });
    }
    const prod = await CartModel.findOne({userId, product}).populate("product");
    console.log(prod);
    if (!prod || !prod.product) {
      return res.status(404).json({ message: "Product not found" });
    }
    const populatedProduct = prod.product as any;

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: populatedProduct.title,
            },
            unit_amount: populatedProduct.price, // in cents
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: "http://localhost:4000/payment_success",
      cancel_url: "http://localhost:4000/payment_cancel",
    });

    res.status(200).json({ url: session.url });
  } catch (error: any) {
    next(error);
  }
}
