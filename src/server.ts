import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import { connectDb } from "./app/db/db";
import { router } from "./app/routers/user.routers";


const app = express();
app.use(cookieParser());

dotenv.config();
app.use(express.json());
const PORT = process.env.PORT;
app.use(router);
connectDb();


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});