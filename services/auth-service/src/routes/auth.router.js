import express from "express";
import { login, register } from "../controllers/auth.controller.js";
import { verifyUser } from "../middlewares/auth.middleware.js";

const authRouter = express.Router();

authRouter.post("/register", register);
authRouter.post("/login", verifyUser, login);

export default authRouter;
