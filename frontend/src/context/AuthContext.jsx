import { createContext, useState, useEffect } from "react";
import { axiosInstance } from "../lib/axios.js";
import useStreamChat from "../hooks/useStreamChat.js";
import useStreamVideo from "../hooks/useStreamVideo.js";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [authUser, setAuthUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const { chatClient, isConnecting, error } = useStreamChat(authUser);
    const { videoClient, isVideoConnecting, videoError } = useStreamVideo(authUser);

   

    useEffect(() => {
    const checkAuth = async () => {
        try {
            const response = await axiosInstance.get("/auth/me");
            setAuthUser(response.data.user);
        } catch (error) {
            console.log("No active session:", error.response?.data?.message);
            setAuthUser(null);
        } finally {
            setIsLoading(false);
        }
    };
    checkAuth();
}, []);

    //Log function implemented
    const logout = async () => {
        try {
            await axiosInstance.post("/auth/logout");
            setAuthUser(null);
        } catch (error) {
            console.error("Logout failed:", error);
        }
    };

    return (
       <AuthContext.Provider
    value={{
        authUser,
        setAuthUser,
        isLoading,
        logout,
        chatClient,
        isConnecting,
        streamError: error,
        videoClient,
        isVideoConnecting,
        videoError
            }}
>
            {children}
        </AuthContext.Provider>
    );
};


