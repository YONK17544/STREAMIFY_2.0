import { useEffect, useState } from "react";
import { getStreamClient, getStreamToken } from "../lib/stream.js";

const useStreamChat = (authUser) => {
    const [chatClient, setChatClient] = useState(null);
    const [isConnecting, setIsConnecting] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
    if (!authUser) {
        setChatClient(null);
        setIsConnecting(false);
        return;
    }

    let isMounted = true;
    let client;

    const connectToStream = async () => {
        try {
            setIsConnecting(true);
            setError(null);

            const { token, apiKey, userId } = await getStreamToken();

            if (!isMounted) return;

            client = getStreamClient(apiKey);

            await client.connectUser(
                {
                    id: userId,
                    name: authUser.fullName,
                    image: authUser.profilePic
                },
                token
            );

            if (isMounted) {
                setChatClient(client);
            } else {
                await client.disconnectUser();
            }

        } catch (error) {
            console.error("Stream connection failed:", error);

            if (isMounted) {
                setError(error);
            }

        } finally {
            if (isMounted) {
                setIsConnecting(false);
            }
        }
    };

    connectToStream();

    return () => {
        isMounted = false;

        if (client?.user) {
            client.disconnectUser().catch(console.error);
        }
    };

}, [authUser?._id]);

return { chatClient, isConnecting, error };

};

export default useStreamChat;

