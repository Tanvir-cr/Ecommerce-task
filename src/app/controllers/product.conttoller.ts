import { NextFunction, Request, Response } from "express";
import { product } from "../model/products.model";

export async function SaleProduct(req: Request, res: Response, next: NextFunction) {
    try {
        console.log(req.body);
        const create = await product.create(req.body);
        res.status(201).json(create);
    } catch (error: any) {
        next(error)
        res.status(400).json({message: error.message})
    }
}
export async function getProduct (req: Request, res: Response, next: NextFunction) {
    try {
        const finduser = await product.find();
        res.status(201).json(finduser);
    } catch (error: any) {
        next(error);
        res.status(400).json({ message: error.message });
    }
}