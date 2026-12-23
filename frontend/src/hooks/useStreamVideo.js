
import { useEffect, useState } from "react";
import { StreamVideoClient } from "@stream-io/video-react-sdk";
import { getVideoToken } from "../lib/video.js";

const useStreamVideo = (authUser) => {
    const [videoClient, setVideoClient] = useState(null);
    const [isVideoConnecting, setIsVideoConnecting] = useState(true);
    const [videoError, setVideoError] = useState(null);

    useEffect(() => {
        if (!authUser?._id) {
            setVideoClient(null);
            setIsVideoConnecting(false);
            return;
        }

        let isActive = true;
        let client;

        const connectToVideo = async () => {
            try {
                setIsVideoConnecting(true);
                setVideoError(null);

                const { token, apiKey, userId } = await getVideoToken();

                if (!isActive) return;

                const tokenProvider = async () => {
                    const data = await getVideoToken();
                    return data.token;
                };

                client = new StreamVideoClient({
                    apiKey,
                    user: {
                        id: userId,
                        name: authUser.fullName,
                        image: authUser.profilePic
                    },
                    token,
                    tokenProvider
                });

                if (isActive) {
                    setVideoClient(client);
                } else {
                    await client.disconnectUser();
                }
            } catch (error) {
                console.error("Video connection failed:", error);

                if (isActive) {
                    setVideoError(error);
                }
            } finally {
                if (isActive) {
                    setIsVideoConnecting(false);
                }
            }
        };

        connectToVideo();

        return () => {
            isActive = false;

            if (client) {
                client.disconnectUser().catch(console.error);
            }
        };
    }, [authUser?._id]);

    return { videoClient, isVideoConnecting, videoError };
};

export default useStreamVideo;
