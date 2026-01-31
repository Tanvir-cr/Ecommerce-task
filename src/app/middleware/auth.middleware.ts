import { NextFunction, Request, Response } from "express";
import { verifyToken } from "../utilities/auth.utilities";
import { JwtPayload, verify } from "jsonwebtoken";


declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload;
    }
  }
}

export const authMiddleware = (...role: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      const token = req.cookies.token;
      if (!token) {
        throw new Error("Unauthorized");
      }
      const decode = verifyToken(token);
      if(role.length && !role.includes(decode.role)){
        throw new Error("you are not paremited to access this route")
      }
      req.user = decode;

      next();
    } catch (error) {
      next(error);
    }
  };
};
