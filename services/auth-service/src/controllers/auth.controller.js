
export const register = (request, response) => {
    const {username, password} = request.body;

    const payload = { username, password };

    response.status(201).json({
        status: "success",
        message: "user created sucessfully",
        details: payload
    });
}

export const login = (request, response) => {
    const {username, password} = request.body;

    const payload = { username, password };

    console.log("verified status: " + request.verifiedStatus);

    response.status(200).json({
        status: "success",
        message: "user login sucessfully",
        details: payload
    });
}
