import ApiError from "../utils/ApiError.js";


// catch out the throw errors and sent as a json
const errorHandler = (err, req, res, next) => {
    console.error(err);

    return res
        .status(err.statusCode || 500)
        .json({
            success: false,
            message: err.message || "Internal server error"
        });
};

export default errorHandler;

