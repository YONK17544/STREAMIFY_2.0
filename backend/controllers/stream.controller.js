import streamClient, { upsertStreamUser } from "../lib/stream.js";
import dotenv from "dotenv";

dotenv.config();
export const getStreamToken = async (req, res) => {
    try {
        const user = req.user;

        await upsertStreamUser(user);

        const token = streamClient.generateUserToken({
            user_id: user._id.toString()
        });

        return res.status(200).json({
            token,
            apiKey: process.env.STREAM_API_KEY,
            userId: user._id.toString()
        });

    } catch (error) {
        console.error("Error generating Stream token:", error);

        return res.status(500).json({
            message: "Internal Server Error"
        });
    }
};