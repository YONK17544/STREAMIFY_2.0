import express from "express";
import { getRecommendedUsers, getUserById, sendFriendRequest, acceptFriendRequest, rejectFriendRequest, getFriendRequests, getMyFriends, getNotifications, markNotificationAsRead, updateProfile} from "../controllers/user.controller.js";
import { protectRoute } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/recommended", protectRoute, getRecommendedUsers);
router.get("/friend-requests", protectRoute, getFriendRequests);
router.get("/friends", protectRoute, getMyFriends);
router.get("/notifications", protectRoute, getNotifications);
router.patch("/notifications/:id/read", protectRoute, markNotificationAsRead);
//DOING THIS TO AVOID ROUTE SHADOWING, PUTTING THIS ROUTE AT THE END
router.get("/:id", protectRoute, getUserById);
router.post("/:id/friend-request", protectRoute, sendFriendRequest);
router.put("/:id/accept", protectRoute, acceptFriendRequest);
router.delete("/:id/reject", protectRoute, rejectFriendRequest);
router.put("/profile", protectRoute, updateProfile);


export default router;

