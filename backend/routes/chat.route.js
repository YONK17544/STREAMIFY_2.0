import express from "express";
import { createConversation } from "../controllers/chat.controller.js";
import { protectRoute } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/create/:id", protectRoute, createConversation);

export default router;