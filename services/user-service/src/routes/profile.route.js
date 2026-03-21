import express from "express";
import {
    userProfile,
    updateUser,
    deleteUser,
    updatePassword,
    getAllUsers
} from "../controllers/profile.controller.js";
import { verifyUser } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/me", verifyUser, userProfile);
router.put("/update", verifyUser, updateUser);
router.delete("/delete", verifyUser, deleteUser);
router.put("/update-password", verifyUser, updatePassword);
router.get("/all", verifyUser, getAllUsers);

export default router;
