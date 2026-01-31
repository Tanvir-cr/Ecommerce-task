import Jwt, { JwtPayload } from "jsonwebtoken";
import { Jwtpaylod } from "../interface/user.interface";

export const singToken = (Playlod: JwtPayload) =>{ 
    return Jwt.sign(Playlod, process.env.JWT_SECRET as string, {expiresIn: "1h"})
}
export const verifyToken = (token: string) => {
    return Jwt.verify(token, process.env.JWT_SECRET as string) as Jwtpaylod
}