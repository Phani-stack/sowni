import db from "../config/db.js";

export const sendMessage = async (request, response) => {
    const senderId = request.user.user_id;
    const { receiver_id, message } = request.body;

    try {
        const [result] = await db.query(
            "INSERT INTO message (sender_id, receiver_id, message) VALUES (?, ?, ?)",
            [senderId, receiver_id, message]
        );

        return response.status(201).json({
            status: "success",
            message: "message sent",
            message_id: result.insertId
        });

    } catch (error) {
        return response.status(500).json({
            status: "failed",
            message: "server error",
            error: error.message
        });
    }
};


export const getMessages = async (request, response) => {
    const userId = request.user.user_id;
    const otherUserId = request.params.userId;

    try {
        const [rows] = await db.query(
            `SELECT * FROM message
             WHERE (sender_id = ? AND receiver_id = ?)
             OR (sender_id = ? AND receiver_id = ?)
             ORDER BY created_at ASC`,
            [userId, otherUserId, otherUserId, userId]
        );

        return response.status(200).json({
            status: "success",
            messages: rows
        });

    } catch (error) {
        return response.status(500).json({
            status: "failed",
            message: "server error",
            error: error.message
        });
    }
};
