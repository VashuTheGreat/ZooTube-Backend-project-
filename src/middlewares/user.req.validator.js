
import asyncHandler from '../utils/asyncHandler.js'
import ApiError from '../utils/ApiError.js';
import ApiResponse from '../utils/ApiResponse.js';
import validator from "validator"

// validating user data correct written or not

const userValidatorRegister=asyncHandler( (req,res,next)=> {

    req.body.avatar=req.files.avatar;
    req.body.coverImage=req.files.coverImage;
    console.log(req.body)
   
let {username,email,fullName,avatar,password}=req.body;
 // Trim all inputs
    username = username?.trim();
    email = email?.trim();
    fullName = fullName?.trim();
    password = password?.trim();


if(!username||!email||!fullName||!avatar||!password) throw new ApiError(400,"all fields required");
    
    
    // 1. Email validation
    if (!validator.isEmail(email)) {
        throw new ApiError(400, "Email is not valid");
    }

    // 2. Username & FullName length validation
    if (username.length < 3 || fullName.length < 3) {
        throw new ApiError(400, "Username and Full Name must be at least 3 characters long");
    }

    // 3. Password validation
    if (password.length < 8) {
        throw new ApiError(400, "Password must be at least 8 characters long");
    }

    next();
}
)





const userValidatorLogin = asyncHandler((req, res, next) => {
    let { username, email, password } = req.body;

    // Trim inputs
    if (username) username = username.trim();
    if (email) email = email.trim();
    if (password) password = password.trim();

    // Check required fields
    if ((!username && !email) || !password) {
        throw new ApiError(400, "Either username or email and password are required");
    }

    // Validate email if provided
    if (email && !validator.isEmail(email)) {
        throw new ApiError(400, "Email is not valid");
    }

    // Validate username length if provided
    if (username && username.length < 3) {
        throw new ApiError(400, "Username must be at least 3 characters long");
    }

    // Validate password length
    if (password.length < 8) {
        throw new ApiError(400, "Password must be at least 8 characters long");
    }

    next();
});


export {userValidatorRegister,userValidatorLogin};