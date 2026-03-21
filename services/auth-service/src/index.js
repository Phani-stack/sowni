import express from "express"
import cors from "cors";
import "dotenv/config";

import authRouter from "./routes/auth.router.js";

const app = express();

const port = process.env.PORT;

app.use(express.json());
app.use(cors());

app.use("/auth", authRouter);

app.get("/", (request, response) => {
    return response.json({
        message: "response from auth service"
    });
});

app.listen(port, () => console.log("order service running on http://localhost:" + port));
