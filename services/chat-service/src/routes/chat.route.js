import express from "express";
import { sendMessage, getMessages } from "../controllers/chat.controller.js";
import { verifyUser } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/send", verifyUser, sendMessage);
router.get("/:userId", verifyUser, getMessages);

export default router;
