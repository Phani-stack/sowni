import express from "express";
import {
    sendFriendRequest,
    getRequests,
    acceptRequest,
    rejectRequest,
    getFriends,
    cancelRequest
} from "../controllers/friend.controller.js";
import { verifyUser } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/request/:requestId", verifyUser, sendFriendRequest);
router.get("/requests", verifyUser, getRequests);
router.put("/accept/:requestId", verifyUser, acceptRequest);
router.put("/reject/:requestId", verifyUser, rejectRequest);
router.get("/friends", verifyUser, getFriends);
router.delete("/cancel/:requestId", verifyUser, cancelRequest);

export default router;
