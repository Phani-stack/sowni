import { Server } from "socket.io";

let io;
const onlineUsers = new Map();

export const initSocket = (server) => {
    io = new Server(server, {
        cors: {
            origin: "*"
        }
    });

    io.on("connection", (socket) => {

        socket.on("register", (userId) => {
            onlineUsers.set(userId, socket.id);
        });

        socket.on("send_message", (data) => {
            const { sender_id, receiver_id, message } = data;

            const receiverSocket = onlineUsers.get(receiver_id);

            if (receiverSocket) {
                io.to(receiverSocket).emit("receive_message", {
                    sender_id,
                    message
                });
            }
        });

        socket.on("disconnect", () => {
            for (let [userId, sockId] of onlineUsers.entries()) {
                if (sockId === socket.id) {
                    onlineUsers.delete(userId);
                }
            }
        });

    });

    return io;
};
