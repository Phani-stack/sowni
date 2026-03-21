import db from "../config/db.js";

export const userProfile = async (request, response) => {
    const userId = request.user.user_id;

    try {
        const [rows] = await db.query(
            "SELECT user_id, email, username, bio, gender FROM user WHERE user_id = ?",
            [userId]
        );

        if (rows.length === 0) {
            return response.status(404).json({
                status: "failed",
                message: "user not found"
            });
        }

        return response.status(200).json({
            status: "success",
            message: "user fetched successfully",
            details: rows[0]
        });

    } catch (error) {
        return response.status(500).json({
            status: "failed",
            message: "server error",
            error: error.message
        });
    }
};


export const updateUser = async (request, response) => {
    const userId = request.user.user_id;
    const { username, bio, gender } = request.body;

    try {
        const [result] = await db.query(
            "UPDATE user SET username = ?, bio = ?, gender = ? WHERE user_id = ?",
            [username || null, bio || null, gender || null, userId]
        );

        if (result.affectedRows === 0) {
            return response.status(404).json({
                status: "failed",
                message: "user not found"
            });
        }

        const [updatedUser] = await db.query(
            "SELECT user_id, email, username, bio, gender FROM user WHERE user_id = ?",
            [userId]
        );

        return response.status(200).json({
            status: "success",
            message: "user updated successfully",
            details: updatedUser[0]
        });

    } catch (error) {
        return response.status(500).json({
            status: "failed",
            message: "server error",
            error: error.message
        });
    }
};


export const deleteUser = async (request, response) => {
    const userId = request.user.user_id;

    try {
        const [result] = await db.query(
            "DELETE FROM user WHERE user_id = ?",
            [userId]
        );

        if (result.affectedRows === 0) {
            return response.status(404).json({
                status: "failed",
                message: "user not found"
            });
        }

        return response.status(200).json({
            status: "success",
            message: "user deleted successfully"
        });

    } catch (error) {
        return response.status(500).json({
            status: "failed",
            message: "server error",
            error: error.message
        });
    }
};


export const updatePassword = async (request, response) => {
    const userId = request.user.user_id;
    const { oldPassword, newPassword } = request.body;

    try {
        const [rows] = await db.query(
            "SELECT password FROM user WHERE user_id = ?",
            [userId]
        );

        if (rows.length === 0) {
            return response.status(404).json({
                status: "failed",
                message: "user not found"
            });
        }

        const bcrypt = (await import("bcryptjs")).default;

        const isMatch = bcrypt.compareSync(oldPassword, rows[0].password);

        if (!isMatch) {
            return response.status(401).json({
                status: "failed",
                message: "old password incorrect"
            });
        }

        const hashedPassword = bcrypt.hashSync(newPassword, 10);

        await db.query(
            "UPDATE user SET password = ? WHERE user_id = ?",
            [hashedPassword, userId]
        );

        return response.status(200).json({
            status: "success",
            message: "password updated successfully"
        });

    } catch (error) {
        return response.status(500).json({
            status: "failed",
            message: "server error",
            error: error.message
        });
    }
};


export const getAllUsers = async (request, response) => {
    try {
        const [rows] = await db.query(
            "SELECT user_id, email, username, bio, gender FROM user"
        );

        return response.status(200).json({
            status: "success",
            count: rows.length,
            users: rows
        });

    } catch (error) {
        return response.status(500).json({
            status: "failed",
            message: "server error",
            error: error.message
        });
    }
};
