
import { axiosInstance } from "./axios.js";

export const getVideoToken = async () => {
    const response = await axiosInstance.get("/stream/token");
    return response.data;
};

export const createVideoCall = async (receiverId) => {
    const response = await axiosInstance.post(
        `/video/create/${receiverId}`
    );

    return response.data;
};