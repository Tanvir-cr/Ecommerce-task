import { Router } from "express";
import { loginUser, profile, resisterUser } from "../controllers/user.controllers";
import { getProduct, SaleProduct } from "../controllers/product.conttoller";
import { authMiddleware } from "../middleware/auth.middleware";
import { role } from "../interface/user.interface";
import { addToCart, removeFromCart, getCart } from "../controllers/cart.controller";
import { addToWishlist, removeFromWishlist, getWishlist } from "../controllers/wishlist.controller";
import { createCheckoutSession } from "../controllers/Stripe.controllers";

export const router = Router();
router.post("/register", resisterUser);
router.post("/loginuser", loginUser);
router.get("/profile", authMiddleware(role.admin, role.user), profile);
router.get("/profile/:id", authMiddleware(role.user), profile);
router.post("/saleProduct", authMiddleware(role.admin), SaleProduct);
router.get("/getProduct", getProduct);

router.post("/cart/add", authMiddleware(role.user, role.admin), addToCart);
router.post("/cart/remove", authMiddleware(role.user), removeFromCart);
router.get("/cart/:userId", authMiddleware(role.user), getCart);

router.post("/wishlist/add", authMiddleware(role.user), addToWishlist);
router.post("/wishlist/remove", authMiddleware(role.user), removeFromWishlist);
router.get("/wishlist/:userId", authMiddleware(role.user), getWishlist);

router.post("/payment", authMiddleware(role.user), createCheckoutSession);

