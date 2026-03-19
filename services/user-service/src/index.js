import express from "express"

const app = express();

const port = 8002;

app.get("/health", (request, response) => {
    return response.send("response from user service (healthy service)");
});

app.listen(port, () => console.log("user service running on http://localhost:" + port));
