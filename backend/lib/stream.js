import dotenv from "dotenv";

dotenv.config();
import { StreamClient } from "@stream-io/node-sdk";

const apiKey = process.env.STREAM_API_KEY;
const apiSecret = process.env.STREAM_API_SECRET;

if (!apiKey || !apiSecret) {
    throw new Error("Stream API credentials are missing.");
}

const streamClient = new StreamClient(apiKey, apiSecret);

export const upsertStreamUser = async (user) => {
    await streamClient.upsertUsers([
        {
            id: user._id.toString(),
            name: user.fullName,
            image: user.profilePic
        }
    ]);
};

export default streamClient;