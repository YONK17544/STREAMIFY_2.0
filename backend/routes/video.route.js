import express from "express";
import { createVideoCall } from "../controllers/video.controller.js";
import { protectRoute } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/create/:id", protectRoute, createVideoCall);

export default router;