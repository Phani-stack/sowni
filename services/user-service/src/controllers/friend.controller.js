import db from "../config/db.js";

export const sendFriendRequest = async (request, response) => {
    const userId = request.user.user_id;
    const receiverId = request.params.requestId;

    try {
        if (userId === parseInt(receiverId)) {
            return response.status(400).json({
                status: "failed",
                message: "cannot send request to yourself"
            });
        }

        const [existing] = await db.query(
            "SELECT * FROM request WHERE request_sender = ? AND request_receiver = ?",
            [userId, receiverId]
        );

        if (existing.length > 0) {
            return response.status(400).json({
                status: "failed",
                message: "request already sent"
            });
        }

        await db.query(
            "INSERT INTO request (request_sender, request_receiver, status) VALUES (?, ?, ?)",
            [userId, receiverId, "pending"]
        );

        return response.status(201).json({
            status: "success",
            message: "request sent successfully"
        });

    } catch (error) {
        return response.status(500).json({
            status: "failed",
            message: "server error",
            error: error.message
        });
    }
};


export const getRequests = async (request, response) => {
    const userId = request.user.user_id;

    try {
        const [rows] = await db.query(
            `SELECT r.request_id, u.user_id, u.username, u.email
             FROM request r
             JOIN user u ON u.user_id = r.request_sender
             WHERE r.request_receiver = ? AND r.status = 'pending'`,
            [userId]
        );

        return response.status(200).json({
            status: "success",
            count: rows.length,
            requests: rows
        });

    } catch (error) {
        return response.status(500).json({
            status: "failed",
            message: "server error",
            error: error.message
        });
    }
};


export const acceptRequest = async (request, response) => {
    const userId = request.user.user_id;
    const requestId = request.params.requestId;

    try {
        const [result] = await db.query(
            "UPDATE request SET status = 'accepted' WHERE request_id = ? AND request_receiver = ?",
            [requestId, userId]
        );

        if (result.affectedRows === 0) {
            return response.status(404).json({
                status: "failed",
                message: "request not found"
            });
        }

        return response.status(200).json({
            status: "success",
            message: "request accepted"
        });

    } catch (error) {
        return response.status(500).json({
            status: "failed",
            message: "server error",
            error: error.message
        });
    }
};


export const rejectRequest = async (request, response) => {
    const userId = request.user.user_id;
    const requestId = request.params.requestId;

    try {
        const [result] = await db.query(
            "UPDATE request SET status = 'rejected' WHERE request_id = ? AND request_receiver = ?",
            [requestId, userId]
        );

        if (result.affectedRows === 0) {
            return response.status(404).json({
                status: "failed",
                message: "request not found"
            });
        }

        return response.status(200).json({
            status: "success",
            message: "request rejected"
        });

    } catch (error) {
        return response.status(500).json({
            status: "failed",
            message: "server error",
            error: error.message
        });
    }
};


export const getFriends = async (request, response) => {
    const userId = request.user.user_id;

    try {
        const [rows] = await db.query(
            `SELECT u.user_id, u.username, u.email
             FROM request r
             JOIN user u
             ON (u.user_id = r.request_sender OR u.user_id = r.request_receiver)
             WHERE (r.request_sender = ? OR r.request_receiver = ?)
             AND r.status = 'accepted'
             AND u.user_id != ?`,
            [userId, userId, userId]
        );

        return response.status(200).json({
            status: "success",
            count: rows.length,
            friends: rows
        });

    } catch (error) {
        return response.status(500).json({
            status: "failed",
            message: "server error",
            error: error.message
        });
    }
};


export const cancelRequest = async (request, response) => {
    const userId = request.user.user_id;
    const receiverId = request.params.requestId;

    try {
        const [result] = await db.query(
            "DELETE FROM request WHERE request_sender = ? AND request_receiver = ? AND status = 'pending'",
            [userId, receiverId]
        );

        if (result.affectedRows === 0) {
            return response.status(404).json({
                status: "failed",
                message: "request not found or already handled"
            });
        }

        return response.status(200).json({
            status: "success",
            message: "request cancelled"
        });

    } catch (error) {
        return response.status(500).json({
            status: "failed",
            message: "server error",
            error: error.message
        });
    }
};
