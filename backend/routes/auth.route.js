//AUTH ROUTER
import express from "express";
import { login, signup, getMe, logout, completeOnboarding } from "../controllers/auth.controller.js";
import { protectRoute } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.get("/me", protectRoute , getMe);
router.post("/logout", logout);
router.put("/onboarding", protectRoute, completeOnboarding);   


export default router;