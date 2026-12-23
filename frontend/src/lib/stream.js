import { StreamChat } from "stream-chat";
import { axiosInstance } from "./axios.js";

export const getStreamToken = async () => {
    const response = await axiosInstance.get("/stream/token");
    return response.data;
};

export const getStreamClient = (apiKey) => {
    return StreamChat.getInstance(apiKey);
};

