import express from "express"

const app = express();

const port = 8003;

app.get("/", (request, response) => {
    return response.json({
        message: "response from notification service"
    });
});

app.listen(port, () => console.log("notification service running at http://localhost:" + port))
