import { randomUUID } from "crypto";
import User from "../models/User.js";
import streamClient, { upsertStreamUser } from "../lib/stream.js";


export const createVideoCall = async (req, res) => {
    try {
        const caller = req.user;
        const receiverId = req.params.id;

        if (caller._id.toString() === receiverId) {
            return res.status(400).json({
                message: "You cannot call yourself."
            });
        }

        const receiver = await User.findById(receiverId);

        if (!receiver) {
            return res.status(404).json({
                message: "User not found."
            });
        }

        const areFriends = caller.friends.some(
            friendId => friendId.toString() === receiverId
        );

        if (!areFriends) {
            return res.status(403).json({
                message: "You can only call your friends."
            });
        }

        await upsertStreamUser(caller);
        await upsertStreamUser(receiver);

        const callId = randomUUID();

        // const call = streamClient.video.call("default", callId);

        const channel = await streamClient.chat.getOrCreateDistinctChannel({
            type: "messaging",
            data: {
                created_by_id: caller._id.toString(),
                members: [
                    { user_id: caller._id.toString() },
                    { user_id: receiverId }
                ]
            }
        });

        const call = streamClient.video.call("default", callId);


        await call.getOrCreate({
            ring: true,
            video: true,
           data: {
                created_by_id: caller._id.toString(),
                members: [
                    { user_id: caller._id.toString() },
                    { user_id: receiver._id.toString() }
                ],
                custom: {
                    channelCid: channel.channel.cid
                }
            }
        });

        const inviteUrl = `${process.env.CLIENT_URL}/call/${callId}`;

        const messageResponse = await streamClient.chat.sendMessage({
            type: "messaging",
            id: channel.channel.id,
            message: {
                text: `I'm inviting you to a video call! Join here: ${inviteUrl}`,
                user_id: caller._id.toString()
            }
        });

        console.log("Video invitation message:", messageResponse);
        console.log("Conversation CID:", channel.channel.cid);
                return res.status(200).json({
                    message: "Video call created successfully.",
                    callId
                });

    } catch (error) {
        console.error("Error creating video call:", error);

        return res.status(500).json({
            message: "Internal server error."
        });

    }
};
