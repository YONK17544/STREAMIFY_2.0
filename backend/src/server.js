import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB }from "../lib/db.js";
import authRouter from "../routes/auth.route.js";
import cookieParser from "cookie-parser";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 5001;

app.get("/", (req, res) =>{
    //send response here
    res.send("Streamify API is listening.");
});

//connect database and start server

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () =>{
    //confirmation message here
    console.log(`Server is running on http://localhost:${PORT}`);
});
}

//AUTH ROUTE
app.use(cookieParser());
app.use("/api/auth", authRouter);

startServer();