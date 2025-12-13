import asyncHandler from '../utils/asyncHandler.js'
import ApiError from '../utils/ApiError.js';
import ApiResponse from '../utils/ApiResponse.js';
import User from '../models/user.model.js';
import {uploadOnCloudinary,deleteOnCloudinary} from '../utils/cloudnary.js';
import jwt from "jsonwebtoken"


// global variable

const token_option={ httpOnly: true,secure:true };

// generating refresh tokens
const generateAccessRefereshToken=async (user)=>{
     const refreshToken = await user.generateRefreshToken();
    const accessToken = await user.generateAccessToken();

    return {accessToken,refreshToken}
}


const registerUser = asyncHandler(async (req, res) => {

    const { username, email, fullName,avatar,coverImage, password } = req.body;

    // Check if user already exists
    const isUserExist = await User.findOne({ email });
    if (isUserExist) throw new ApiError(400, "user already exist please login");

    // Multer files
    const avatarLocal = avatar[0]?.path;
    let coverImageLocal;
    if (req.files && Array.isArray(req.coverImage) && req.coverImage.length>0){
     coverImageLocal =req.coverImage[0].path;
    }

    let avatarUrl = "";
    let coverImageUrl = "";

    // Upload avatar to cloudinary
    if (avatarLocal) {
        const resultA = await uploadOnCloudinary(avatarLocal);
        avatarUrl = resultA?.url || "";
        console.log("avatar uploaded:", resultA);
    }

    // Upload cover image to cloudinary
    if (coverImageLocal) {
        const resultC = await uploadOnCloudinary(coverImageLocal);
        coverImageUrl = resultC?.url || "";
        console.log("coverImage uploaded:", resultC);
    }


    // Set cookies
   

    // Create user in DB
    const user = await User.create({
        username,
        email,
        fullName,
        password,
        avatar: avatarUrl,
        coverImage: coverImageUrl
    });

    
    const user_created = await User.findById(user._id).select("-password -refreshToken"); // take out all the data except password and refreshToken

    


    return res
        .status(200)
        .json(new ApiResponse(200, user_created, "User registered successfully"));
});



const loginUser = asyncHandler(async (req, res) => {
        // Find user by email or username
        // Check password
        // Generate new tokens
        // Update refresh token in DB
        // Send response without password




    const { email, username, password } = req.body;

    const user = await User.findOne({
        $or: [{ email }, { username }]
    });

    if (!user) throw new ApiError(404, "Either username/email or password is incorrect");

    const isPasswordValid = await user.isPasswordCorrect(password);
    if (!isPasswordValid) throw new ApiError(401, "password is incorrect");

    try{
      const {accessToken,refreshToken}=await generateAccessRefereshToken(user);
     user.refreshToken = refreshToken; 


    await user.save({validateBeforeSave:false}); // just save only one field need not to validate every field




    const userData = await User.findById(user._id).select("-password -refreshToken");

    return res.cookie("refreshToken", refreshToken, token_option)
    .cookie("accessToken", accessToken, token_option)
    .json(new ApiResponse(200, {userData,accessToken,refreshToken}, "User logged in successfully"));

    }
    catch(e){
        throw new ApiError(500,"error in generating tokens")

    }

   

   
    
});



const logout=asyncHandler(async (req,res)=>{
    const user_id=req.user._id;
 const user=await User.findById(user_id);

 user.refreshToken=undefined;
 user.save({validateBeforeSave:false})

    console.log(user)

    
  
    res.clearCookie("refreshToken", token_option)
    .clearCookie("accessToken",token_option)
    .json(new ApiResponse(200,"user logged Out successfully"))
})

// if token expire frontend one can hit req to it and refresh token new AccessToken
const refreshAccessToken=asyncHandler(async (req,res)=>{

    const incommingRefreshToken=req.cookies.refreshToken||req.body.refreshToken;

    if(!incommingRefreshToken) throw new ApiError(401,"unautherized request");

    const decoded_token=jwt.verify(incommingRefreshToken,process.env.REFRESH_TOKEN_SECRET);

    const user=await User.findById(decoded_token?._id);

    if(incommingRefreshToken!==user?.refreshAccessToken){
        throw new ApiError(401,"Refresh token is expired or used");

    }

    const {accessToken,newRefreshToken}=await generateAccessRefereshToken(user);
    user.refreshToken = newRefreshToken;
    await user.save({validateBeforeSave:false});

    return res.status(200)
    .cookie("accessToken",accessToken,token_option)
    .cookie("refreshToken",newRefreshToken,token_option)
    .json(
        new ApiResponse(
            200,
            {accessToken,refreshToken:newRefreshToken},
            "Access token refreshed"
        )
    )
    



})


const changePassword=asyncHandler(async (req,res)=>{
    const {oldPassword,newPassword}=req.body;
    if(newPassword.trim().length<8) throw new ApiError(400,"password must be at least 8 char")

    const user_id=req.user._id;

    const user=await User.findById(user_id);
    if(!user) throw new ApiError(401,"invalid user");

    const isOkpassword=await user.isPasswordCorrect(oldPassword);
    if(!isOkpassword) throw new ApiError(401,"incorrect password");

    user.password=newPassword;
    await user.save({validateBeforeSave:false});

    return res.status(200).json(new ApiResponse(200,{},"password changed"))
})


const getCurrentUser=asyncHandler(async (req,res)=>{

    return res.status(200)
    .json(new ApiResponse(200,req.user,"current user fetched succesfully"));
})

const updateAccountDetails=asyncHandler( async (req,res)=>{
    const {fullName,email}=req.body;
    if(!fullName && !email) throw new ApiError(402,"all fields are required");

    const user=await User.findByIdAndUpdate(
        req.user?._id,
        {
            $set:{
                fullName,
                email
            }
        },
        {new:true} // returns the updated model


    ).select("-password")

    return res.status(200).json(new ApiResponse(200,user,"User Account updated successfully"));

})


const updateUserAvatar=asyncHandler(async (req,res)=>{
    const avatarLocalPath=req.files.avatar[0]?.path

    if(!avatarLocalPath) throw new ApiError(400,"Avatar file is missing");

    const result=await uploadOnCloudinary(avatarLocalPath);

    if(!result) throw new ApiError(500,"error while uploading");
    const user =await User.findByIdAndUpdate(
        req.user?._id,
        {
            $set:{
                avatar:result?.url||""

            }
        },
        {new:true}
    ).select("-password -refreshToken");

    if(req.user.avatar) await deleteOnCloudinary(req.user.avatar); // deletes image by url

    res.status(200).json(new ApiResponse(200,user,"user Avatar updated"))
});



const updateUserCoverImage=asyncHandler(async (req,res)=>{
    const coverImageLocalPath=req.files.coverImage[0]?.path

    if(!coverImageLocalPath) throw new ApiError(400,"CoverImage file is missing");

    const result=await uploadOnCloudinary(coverImageLocalPath);

    if(!result) throw new ApiError(500,"error while uploading");
    const user =await User.findByIdAndUpdate(
        req.user?._id,
        {
            $set:{
                coverImage:result?.url||""

            }
        },
        {new:true}
    ).select("-password -refreshToken");

if(req.user.coverImage) await deleteOnCloudinary(req.user.coverImage);
    res.status(200).json(new ApiResponse(200,user,"user coverImage updated"))
});


const getUserChannelProfile=asyncHandler(async (req,res)=>{
    console.log(req.query)
    const {username}=req.query;

    if(!username?.trim()){
        throw new ApiError(400,"username is missing");
    }

    const channel=await User.aggregate([
        {
            $match:{ // just like select * where username is username
                username:username?.trim().toLowerCase()
            }
        },
        {
            $lookup:{ // merge data go to subscription model match _id field with channel and take out data as subscribers
                from:"subscriptions",
                localField:"_id",
                foreignField:"channel",
                as:"subscribers"
            }
        },
        {
            $lookup:{
                from:"subscriptions",
                localField:"_id",
                foreignField:"subscriber",
                as:"subscribedTo"
            }
        },
        {
            $addFields:{ // add a new field in the data 
                subscribersCount:{
                    $size:"$subscribers" // adding subscriber count field
                },
                channelSubscribedToCount:{
                    $size:"$subscribedTo" // adding subscribedTo count field
                },
                isSubscribed:{
                    $cond:{ // if  the current user._id is equal to subscribers.subscriber then it means subscribed 
                        if:{$in:[req.user?._id,"$subscribers.subscriber"]},
                        then:true,
                        else:false
                    }
                }
            }
        },
        {
            $project:{  // selecting only required fields
                fullName:1,
                username:1,
                subscribersCount:1,
                channelSubscribedToCount:1,
                isSubscribed:1,
                avatar:1,
                coverImage:1,
                email:1
            }
        }
    ]);

    if (!channel?.length){
        throw new ApiError(404,"channel does not exists")
    }

    return res.status(200)
    .json(
        new ApiResponse(200,channel[0],"User channel fetched successfully")
    )
})



const getWatchHistory = asyncHandler(async(req, res) => {
    const user = await User.aggregate([
        {
            $match: {
                _id: req.user._id
            }
        },
        {
            $lookup: {
                from: "videos",
                localField: "watchHistory",
                foreignField: "_id",
                as: "watchHistory",
                pipeline: [
                    {
                        $lookup: {
                            from: "users",
                            localField: "owner",
                            foreignField: "_id",
                            as: "owner",
                            pipeline: [
                                {
                                    $project: {
                                        fullName: 1,
                                        username: 1,
                                        avatar: 1
                                    }
                                }
                            ]
                        }
                    },
                    {
                        $addFields:{
                            owner:{
                                $first: "$owner"
                            }
                        }
                    }
                ]
            }
        }
    ])

    return res
    .status(200)
    .json(
        new ApiResponse(
            200,
            user[0].watchHistory,
            "Watch history fetched successfully"
        )
    )
})

const addWatchHistory=asyncHandler(async(req,res)=>{
    const {videoId}=req.body;
    const user=await User.findById(req.user._id);
    if(!user) throw new ApiError(404,"User not found");
    user.watchHistory.push(videoId);
    await user.save({validateBeforeSave:false});
    return res.status(200)
    .json(new ApiResponse(200,user.watchHistory,"Watch history added successfully"))
})

export {registerUser,loginUser,logout,changePassword,getCurrentUser,updateAccountDetails,updateUserAvatar,updateUserCoverImage,getUserChannelProfile,getWatchHistory,addWatchHistory,refreshAccessToken};
