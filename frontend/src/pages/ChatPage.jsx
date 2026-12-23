
import { useContext, useEffect, useMemo } from "react";
import { AuthContext } from "../context/AuthContext";
import { ChannelPaginator } from "stream-chat";
import {
    useChannel,
    useChannelMembersState
} from "stream-chat-react";

import {
    Chat,
    ChannelHeader,
    ChannelNavigation,
    MessageList,
    MessageComposer
} from "stream-chat-react";

import {
    ChatView,
    ChannelSlot
} from "stream-chat-react/slot-layout";
import { useNavigate } from "react-router";
import { createVideoCall } from "../lib/video.js";
import { useState } from "react";


function VideoCallButton({ currentUserId }) {
    const channel = useChannel();
    const members = useChannelMembersState(channel);
    const navigate = useNavigate();

    const [isCalling, setIsCalling] = useState(false);

    const otherMember = Object.values(members ?? {}).find(
        member => member.user_id !== currentUserId
    );

    const receiverId = otherMember?.user_id;

    const handleVideoCall = async () => {
        try {
            setIsCalling(true);

            const data = await createVideoCall(receiverId);

            navigate(`/call/${data.callId}`);

        } catch (error) {
            console.error("Failed to start video call:", error);
            alert(error.response?.data?.message || "Unable to start video call.");
        } finally {
            setIsCalling(false);
        }
    };

    return (
        <button
            onClick={handleVideoCall}
            disabled={!receiverId || isCalling}
        >
            {isCalling ? "Starting call..." : "Video Call"}
        </button>
    );
}

function ChatPage() {
    const { chatClient, isConnecting, streamError, authUser } =
        useContext(AuthContext);

    const userId = authUser?._id;

    const paginator = useMemo(() => {
        if (!chatClient || !userId) return null;

        return new ChannelPaginator({
            client: chatClient,
            filters: {
                type: "messaging",
                members: { $in: [userId] }
            },
            id: "streamify-inbox",
            sort: [
                { direction: -1, field: "last_message_at" }
            ],
            paginatorOptions: {
                pageSize: 20
            }
        });
    }, [chatClient, userId]);

    useEffect(() => {
        if (!paginator || !chatClient) return;

        chatClient.channelManager.insertPaginator({ paginator });

        return () => {
            chatClient.channelManager.removePaginator(paginator);
        };
    }, [chatClient, paginator]);

    if (isConnecting) {
        return <div>Connecting to chat...</div>;
    }

    if (streamError) {
        return (
            <div>
                Unable to connect to chat: {streamError.message}
            </div>
        );
    }

    if (!chatClient || !paginator) {
        return (
            <div>
                Chat is unavailable. Please try logging in again.
            </div>
        );
    }

    return (

        <div className="chat-page">
             <Chat client={chatClient}>
            <ChatView
                layouts={[
                    {
                        id: "channels",
                        slots: ["channel"]
                    }
                ]}
                views={{
                    channels: (
                        <>
                            <ChannelNavigation />
                           <ChannelSlot slot="channel">
                                <ChannelHeader />
                                <VideoCallButton currentUserId={userId} />
                                <MessageList />
                                <MessageComposer />
                            </ChannelSlot>
                        </>
                    )
                }}
            />
        </Chat>
        </div>
       
    );
}

export default ChatPage;

