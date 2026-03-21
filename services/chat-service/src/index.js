import express from "express";
import http from "http";
import chatRoutes from "./routes/chat.routes.js";
import { initSocket } from "./socket/socket.js";

const app = express();
const server = http.createServer(app);

app.use(express.json());

const port = process.env.PORT;

app.use("/chat", chatRoutes);

initSocket(server);


app.get("/", (request, response) => {
    return response.json({
        message: "response from notification service"
    });
});

app.listen(port, () => console.log("notification service running at http://localhost:" + port))
