import jwt from "jsonwebtoken";
import "dotenv/config";

export const verifyUser = (request, response, next) => {
    try {
        const authHeader = request.headers.authorization;

        if (!authHeader) {
            return response.status(401).json({
                status: "failed",
                message: "no token provided"
            });
        }

        const parts = authHeader.split(" ");
        if (parts.length !== 2 || parts[0] !== "Bearer") {
            return response.status(401).json({
                status: "failed",
                message: "invalid token format"
            });
        }

        const token = parts[1];

        const code = process.env.JWT_SECRET;

        const decoded = jwt.verify(token, code);

        request.user = decoded;

        next();

    } catch (error) {
        return response.status(401).json({
            status: "failed",
            message: "invalid or expired token"
        });
    }
};
