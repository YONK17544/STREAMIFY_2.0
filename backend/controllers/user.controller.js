import User from "../models/User.js";
//Importing the Notification model to create notifications for friend requests and acceptances
import Notification from "../models/Notification.js";

export const getRecommendedUsers = async (req, res) => {
    try {
        const currentUserId = req.user.id;

        const recommendedUsers = await User.find({
            _id: { $ne: currentUserId },
            isOnboarded: true
        }).select("fullName profilePic bio nativeLanguage learningLanguage location");

        res.status(200).json({ users: recommendedUsers });

    }catch (error) {
        console.error("Error fetching recommended users:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }

}

export const getUserById = async (req, res) => {
    try{
        const userId = req.params.id;
        const user = await User.findById(userId).select("fullName profilePic bio nativeLanguage learningLanguage location");
        if(!user){
            return res.status(404).json({message: "User not found."});
        }

        res.status(200).json({user});
    }
    catch(error){
        if (error.name === "CastError") {
            return res.status(400).json({ message: "Invalid user ID." });
        }

        console.error("Error fetching user by ID:", error);
        res.status(500).json({message: "Internal Server Error"});
    }
}

//FUNCTIONALITY TO HANDLE FRIEND REQUESTS AND FEATURES

export const sendFriendRequest = async (req, res) => {
    try {
        const senderId = req.user._id;
        const receiverId = req.params.id;

        if (senderId.toString() === receiverId) {
            return res.status(400).json({ message: "You cannot send a friend request to yourself." });
        }

        const sender = await User.findById(senderId);
        const receiver = await User.findById(receiverId);

        if (!sender) {
            return res.status(404).json({ message: "Sender not found." });
        }

        if (!receiver) {
            return res.status(404).json({ message: "Receiver not found." });
        }

        if (sender.friends.some(id => id.equals(receiverId))) {
            return res.status(400).json({ message: "You are already friends with this user." });
        }
        if (sender.sentFriendRequests.some(id => id.equals(receiverId))) {
            return res.status(400).json({ message: "Friend request already sent." });
        }
        if (receiver.sentFriendRequests.some(id => id.equals(senderId))) {
            return res.status(400).json({ message: "Friend request already received from this user." });
        }

        sender.sentFriendRequests.push(receiverId);
        receiver.friendRequests.push(senderId);

        await sender.save();
        await receiver.save();

        // Create a notification for the receiver about the friend request
        await Notification.create({
            recipient: receiverId,
            sender: senderId,
            type: "friend_request"
        });

        res.status(200).json({ message: "Friend request sent successfully." });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid user ID."
            });
        }

        console.error("Error sending friend request:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
}

export const acceptFriendRequest = async (req, res) => {
    // Your implementation
     try {
        const receiverId = req.user._id;
        const senderId = req.params.id;

        const receiver = await User.findById(receiverId);
        const sender = await User.findById(senderId);

        if (!sender) {
            return res.status(404).json({ message: "Sender not found." });
        }

        if (!receiver) {
            return res.status(404).json({ message: "Receiver not found." });
        }

        if (!receiver.friendRequests.some(id => id.equals(senderId))) {
            return res.status(400).json({ message: "No friend request from this user." });
        }   

        // Add each other as friends
        receiver.friends.push(senderId);
        sender.friends.push(receiverId);
        // Remove the friend request
        receiver.friendRequests = receiver.friendRequests.filter(id => !id.equals(senderId));
        sender.sentFriendRequests = sender.sentFriendRequests.filter(id => !id.equals(receiverId));

        await receiver.save();
        await sender.save();

        // Create a notification for the sender about the acceptance of the friend request
        await Notification.create({
            recipient: senderId,
            sender: receiverId,
            type: "friend_request_accepted"
        });
        
        res.status(200).json({ message: "Friend request accepted successfully." });

    } catch (error) {

         if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid user ID."
            });
        }
        
        console.error("Error accepting friend request:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

export const rejectFriendRequest = async (req, res) => {
    // Your implementation
    try {
        const receiverId = req.user._id;
        const senderId = req.params.id;

        const receiver = await User.findById(receiverId);
        const sender = await User.findById(senderId);

        if (!sender) {
            return res.status(404).json({ message: "Sender not found." });
        }   

        if (!receiver) {
            return res.status(404).json({ message: "Receiver not found." });
        }   

        if (!receiver.friendRequests.some(id => id.equals(senderId))) {
            return res.status(400).json({ message: "No friend request from this user." });
        }

        // Remove the friend request
        receiver.friendRequests = receiver.friendRequests.filter(id => !id.equals(senderId));
        sender.sentFriendRequests = sender.sentFriendRequests.filter(id => !id.equals(receiverId)); 

        await receiver.save();
        await sender.save();

        return res.status(200).json({
            message: "Friend request rejected successfully."
        });
    }
    catch (error) {
        
         if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid user ID."
            });
        }
        
        console.error("Error rejecting friend request:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

export const getFriendRequests = async (req, res) => {
    try{
        const userId = req.user._id;
        const user = await User.findById(userId).populate("friendRequests", "fullName profilePic bio nativeLanguage learningLanguage location");

        if(!user){
            return res.status(404).json({message: "User not found."});
        }

        return res.status(200).json({friendRequests: user.friendRequests});
    }catch(error){
        console.error("Error fetching friend requests:", error);
        res.status(500).json({message: "Internal Server Error"});
    }
}

export const getMyFriends = async (req, res) => {
    try {
        const userId = req.user._id;

        // Your implementation
        const user = await User.findById(userId).populate("friends", "fullName profilePic bio nativeLanguage learningLanguage location");

        if (!user) {
            return res.status(404).json({ message: "User not found." });
        }

        return res.status(200).json({ friends: user.friends });

    } catch (error) {
        console.error("Error fetching friends:", error);
        return res.status(500).json({
            message: "Internal Server Error"
        });
    }
};

export const getNotifications = async (req, res) => {
    try {
        // Your implementation
        const userId = req.user._id;

        const myNotifications = await Notification.find({ recipient: userId })
            .populate("sender", "fullName profilePic")
            .sort({ createdAt: -1 });
        
        return res.status(200).json({ notifications: myNotifications });

    } catch (error) {
        // Error handling
        console.error("Error fetching notifications:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

export const markNotificationAsRead = async (req, res) => {
    try{
        const userId = req.user._id;
        const notificationId = req.params.id;

        const notification = await Notification.findOneAndUpdate(
            { _id: notificationId, recipient: userId },
            { read: true },
            { new: true }
        );

        if (!notification) {
            return res.status(404).json({
                message: "Notification not found."
            });
        }

        return res.status(200).json({
            message: "Notification marked as read.",
            notification
        });

    } catch(error){
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid notification ID."
            });
        }

        console.error("Error marking notification as read:", error);

        return res.status(500).json({
            message: "Internal Server Error"
        });
    }
}

export const updateProfile = async (req, res) => {
    try {
        const userId = req.user._id;

        const {
            fullName,
            bio,
            nativeLanguage,
            learningLanguage,
            location,
            profilePic
        } = req.body;

        const updateData = {};

        if (fullName !== undefined) updateData.fullName = fullName;
        if (bio !== undefined) updateData.bio = bio;
        if (nativeLanguage !== undefined) updateData.nativeLanguage = nativeLanguage;
        if (learningLanguage !== undefined) updateData.learningLanguage = learningLanguage;
        if (location !== undefined) updateData.location = location;
        if (profilePic !== undefined) updateData.profilePic = profilePic;

        if (Object.keys(updateData).length === 0) {
            return res.status(400).json({
                message: "No profile information provided to update."
            });
        }

       if (updateData.fullName !== undefined) {
            if (typeof updateData.fullName !== "string" || !updateData.fullName.trim()) {
                return res.status(400).json({
                    message: "Full name must be a non-empty string."
                });
            }

            updateData.fullName = updateData.fullName.trim();
        }

        const updatedUser = await User.findByIdAndUpdate(
            userId,
            updateData,
            {
                new: true,
                runValidators: true
            }
        ).select("-password");

        if (!updatedUser) {
            return res.status(404).json({
                message: "User not found."
            });
        }

        return res.status(200).json({
            message: "Profile updated successfully.",
            user: updatedUser
        });

    } catch (error) {
        console.error("Error updating profile:", error);
        return res.status(500).json({
            message: "Internal Server Error."
        });
    }
};