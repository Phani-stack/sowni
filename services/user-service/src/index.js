import express from "express"
import "dotenv/config";
import db from "./config/db.js";
import Friendrouter from "./routes/friend.route.js";
import Profilerouter from "./routes/profile.route.js";
const app = express();

const port = process.env.PORT;

app.use("/friend", Friendrouter);
app.use("/profile", Profilerouter);

app.get("/health", (request, response) => {
    return response.send("response from user service (healthy service)");
});

app.listen(port, () => {
    console.log("user service running on http://localhost:" + port);
    if (async () => [await db.query("SELECT * FROM user")]) console.log("databse connected");
});
