import express from "express"
import cors from "cors";

import authRouter from "./routes/auth.router.js";

const app = express();

const port = 8001;

app.use(express.json());
app.use(cors());

app.use("/auth", authRouter);

app.get("/", (request, response) => {
    return response.json({
        message: "response from auth service"
    });
});

app.listen(port, () => console.log("order service running on http://localhost:" + port));
