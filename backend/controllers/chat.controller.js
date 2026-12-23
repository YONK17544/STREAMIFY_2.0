import User from "../models/User.js";
import streamClient, { upsertStreamUser } from "../lib/stream.js";

export const createConversation = async (req, res) => {
    try {
        const currentUserId = req.user._id;
        const otherUserId = req.params.id;

        const otherUser = await User.findById(otherUserId);

        if (!otherUser) {
            return res.status(404).json({
                message: "User not found."
            });
        }

        const isFriend = req.user.friends.some(
            (friendId) => friendId.toString() === otherUserId
        );

        if (!isFriend) {
            return res.status(403).json({
                message: "You can only message your friends."
            });
        }

        await upsertStreamUser(req.user);
        await upsertStreamUser(otherUser);

        const channel = await streamClient.chat.getOrCreateDistinctChannel({
        type: "messaging",
        data: {
            created_by_id: currentUserId.toString(),
            members: [
                { user_id: currentUserId.toString() },
                { user_id: otherUserId }
            ]
        }
    });

        return res.status(200).json({
        message: "Conversation created successfully.",
        channelId: channel.channel.id
    });



    } catch (error) {
        console.error("Error creating conversation:", error);

        return res.status(500).json({
            message: "Internal Server Error."
        });
    }
};