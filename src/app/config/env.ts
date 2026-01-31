import dotenv from "dotenv"
dotenv.config()
export const env = {
  PORT: process.env.PORT || 3000,
  MONGODB_URI: process.env.MONGODB_URI || "mongodb://localhost:27017/myapp",
  STRIPE_SECRET: process.env.STRIPE_SECRET || "YOUR_STRIPE_SECRET_PLACEHOLDER"
};