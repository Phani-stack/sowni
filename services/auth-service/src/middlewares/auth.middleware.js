
export const verifyUser = (request, response, next) => {
    const { username, password } = request.body;
    if (username && password) {
        request.verifiedStatus = true;
        console.log("user verified sucessfully");
        next();
    } else {
        console.log("user not verrified")
        return response.status(301).json({
            status: "failed",
            message: "user not verified"
        })
    }

}
