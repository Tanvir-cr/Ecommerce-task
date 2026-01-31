import { JwtPayload } from "jsonwebtoken";

declare module Express {
  interface Request {
    user?: JwtPayload
  }
}