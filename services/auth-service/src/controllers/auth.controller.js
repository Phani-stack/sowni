import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import db from "../config/db.js";
import "dotenv/config";


export const register = async (request, response) => {
    const { email, password } = request.body;

    try {
        const code = process.env.JWT_SECRET;

        const [existingUser] = await db.query(
            "SELECT user_id FROM user WHERE email = ?",
            [email]
        );

        if (existingUser.length > 0) {
            return response.status(400).json({
                status: "failed",
                message: "email already exists"
            });
        }

        const hashedPassword = bcrypt.hashSync(password, 10);

        const [result] = await db.query(
            "INSERT INTO user (email, password) VALUES (?, ?)",
            [email, hashedPassword]
        );

        const user_id = result.insertId;

        const payload = { user_id };
        const token = jwt.sign(payload, code, { expiresIn: "1d" });

        return response.status(201).json({
            status: "success",
            message: "user created successfully",
            token: token
        });

    } catch (error) {
        return response.status(500).json({
            status: "failed",
            message: "server error",
            error: error.message
        });
    }
};


export const login = async (request, response) => {
    const { email, password } = request.body;

    try {
        const [rows] = await db.query(
            "SELECT user_id, password FROM user WHERE email = ?",
            [email]
        );

        if (rows.length === 0) {
            return response.status(401).json({
                status: "failed",
                message: "email not found"
            });
        }

        const isMatch = bcrypt.compareSync(password, rows[0].password);

        if (!isMatch) {
            return response.status(401).json({
                status: "failed",
                message: "password is incorrect"
            });
        }

        const code = process.env.JWT_SECRET;

        const payload = { user_id: rows[0].user_id };

        const token = jwt.sign(payload, code, { expiresIn: "1d" });

        return response.status(200).json({
            status: "success",
            message: "login successful",
            token: token
        });

    } catch (error) {
        return response.status(500).json({
            status: "failed",
            message: "server error",
            error: error.message
        });
    }
};
