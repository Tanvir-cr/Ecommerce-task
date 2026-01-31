import { NextFunction, Request, Response } from "express";
import { UserModel } from "../model/user.model";
import bcrypt from "bcrypt";
import { singToken } from "../utilities/auth.utilities";

export async function resisterUser (req: Request, res: Response, next: NextFunction) {
    try {
        const create = await UserModel.create(req.body);
        res.status(201).json(create);
    } catch (error: any) {
        next(error)
        res.status(400).json({message: error.message})
    }
}
export async function loginUser (req: Request, res: Response, next: NextFunction) {
    try {
        const loginUser = await UserModel.findOne({email:req.body.email});
        if(!loginUser){
            throw new Error("user not faund");
        }
         const isMatch = await bcrypt.compare(req.body.password, loginUser.password)
        if(!isMatch){
            throw new Error("Invalid password");
        }
        const token = singToken({role: loginUser.role,  userId: loginUser?._id.toString()});
        res.cookie("token", token, {
            httpOnly: true,
        });
        res.status(201).json(loginUser);
    } catch (error: any) {
        next(error)
        res.status(400).json({message: error.message})
    }
}
export async function profile (req: Request, res: Response, next: NextFunction) {
    try {
        const profile = await UserModel.findOne({_id: req.user?.userId});
        res.json(profile);
    } catch (error) {
        next(error);
        res.status(400).json({ message: "not valid profile", error });
    }
}
export async function viweProfile (req: Request, res: Response, next: NextFunction) {
    try {
        const profile = await UserModel.findById(req.params.id);
        res.json(profile);
    } catch (error) {
        next(error);
        res.status(400).json({ message: "not valid profile", error });
    }
}
