import asyncHandler from '../utils/asyncHandler.js'
import ApiError from '../utils/ApiError.js';
import ApiResponse from '../utils/ApiResponse.js';
import Video from '../models/video.model.js';
import {uploadOnCloudinary,deleteOnCloudinary} from '../utils/cloudnary.js';
import jwt from "jsonwebtoken"
import mongoose from "mongoose"
import User from "../models/user.model.js";

const registerVideo=asyncHandler(async (req,res)=>{
    console.log(req.files)
    const videoFileLocalPath=req.files?.Video[0]?.path;
    const thumbnailFileLocalPath=req.files?.Thumbnail[0]?.path;
    
    if (!videoFileLocalPath || !thumbnailFileLocalPath){
        throw new ApiError(400,"Video and thumbnail are required")
    }
    const owner=req.user._id;
    const {title,description,isPublished}=req.body;
   
  

    const video_result=await uploadOnCloudinary(videoFileLocalPath);
    const thumbnail_result=await uploadOnCloudinary(thumbnailFileLocalPath);

    const videoUrl=video_result?.url;
    const thumbnailUrl=thumbnail_result?.url;

    const video=await Video.create({
        owner,
        title,
        description,
        isPublished,
        videoFile:videoUrl,
        thumbnail:thumbnailUrl,
        duration:video_result?.duration || 0 
    })


    return res.status(200).json(new ApiResponse(200,video,"Video created successfully"))

});

const updateVideo=asyncHandler(async (req,res)=>{
    const {title,description}=req.body;
    const video=await Video.findById(req.query.videoId);
    if (!video){
        throw new ApiError(404,"Video not found")
    }
    video.title=title;
    video.description=description;
    await video.save();
    return res.status(200).json(new ApiResponse(200,video,"Video updated successfully"))
})

const deleteVideo=asyncHandler(async (req,res)=>{
    const video=await Video.findByIdAndDelete(req.query.videoId);
    if (!video){
        throw new ApiError(404,"Video not found")
    }
    if(video.videoFile) await deleteOnCloudinary(video.videoFile);
    if(video.thumbnail) await deleteOnCloudinary(video.thumbnail);
    return res.status(200).json(new ApiResponse(200,video,"Video deleted successfully"))
})


const getUserVideos=asyncHandler(async (req,res)=>{
    // firstly take user id from req
    // aggreation to fetch the videos from n number to m
    // send videos detail to frontend

    const user_id=req.user?._id;

    const from=parseInt(req.query?.from);
    const to=parseInt(req.query?.to);

    if(isNaN(from)||isNaN(to)) throw new ApiError(400,"from and to are required");


    // wo videos jo sirf user_id ki ho
    const videos_details=await Video.aggregate([
        {
           $match:{
            owner:user_id

           },
        },
        {
           $sort:{createdAt:-1}
        },
        {
            $skip:from
        },
        {
            $limit:to - from +1
        },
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
            $addFields: {
                owner: {
                    $first: "$owner"
                }
            }
        }
    ]);


    res.status(200).json(new ApiResponse(200,videos_details,"videos fetched "))


})

const getVideoById=asyncHandler(async (req,res)=>{
    // console.log(req.query)
    const video=await Video.findById(req.query.videoId);
    if (!video){
        throw new ApiError(404,"Video not found")
    }
    return res.status(200).json(new ApiResponse(200,video,"Video fetched successfully"))
})

const getUserVideosByUsername = asyncHandler(async (req, res) => {
    const { username } = req.query;
    
    if (!username) throw new ApiError(400, "username is required");

    // Find user by username
    const user = await User.findOne({ username: username.toLowerCase() });
    if (!user) throw new ApiError(404, "User not found");

    // Fetch videos for this user
    const videos_details = await Video.find({ owner: user._id, isPublished: true })
        .populate('owner', 'fullName username avatar')
        .sort({ createdAt: -1 });

    res.status(200).json(new ApiResponse(200, videos_details, "User videos fetched"));
});

const getAllVideos=asyncHandler(async (req,res)=>{
    // firstly take user id from req
    // aggreation to fetch the videos from n number to m
    // send videos detail to frontend

    const user_id=req.query?.userId;

    const from=parseInt(req.query?.from);
    const to=parseInt(req.query?.to);

    if(isNaN(from)||isNaN(to)) throw new ApiError(400,"from and to are required");


    // wo videos jo sirf user_id ki ho
    // const videos_details=await Video.aggregate([
    //     {
    //        $match:{
    //         owner:new mongoose.Types.ObjectId(user_id)

    //        },
    //     },
    //     {
    //        $sort:{createdAt:-1}
    //     },
    //     {
    //         $skip:from
    //     },
    //     {
    //         $limit:to - from +1
    //     },
    //     {
    //         $lookup: {
    //             from: "users",
    //             localField: "owner",
    //             foreignField: "_id",
    //             as: "owner",
    //             pipeline: [
    //                 {
    //                     $project: {
    //                         fullName: 1,
    //                         username: 1,
    //                         avatar: 1
    //                     }
    //                 }
    //             ]
    //         }
    //     },
    //     {
    //         $addFields: {
    //             owner: {
    //                 $first: "$owner"
    //             }
    //         }
    //     }
    // ]);

    const videos_details = await Video.find({ isPublished: true }).populate('owner', 'fullName username avatar').sort({ createdAt: -1 }).limit(100);
console.log(videos_details)
    res.status(200).json(new ApiResponse(200,videos_details,"videos fetched "))


})


const updateVideoThumbnail=asyncHandler(async (req,res)=>{
    const thumbnailFileLocalPath=req.files?.Thumbnail[0]?.path;
    const video=await Video.findById(req.query.videoId);
    if (!video){
        throw new ApiError(404,"Video not found")
    }
    if(video.thumbnail) await deleteOnCloudinary(video.thumbnail);

    const thumbnail_result=await uploadOnCloudinary(thumbnailFileLocalPath);
    video.thumbnail=thumbnail_result?.url;
    await video.save();
    return res.status(200).json(new ApiResponse(200,video,"Video thumbnail updated successfully"))
})

const toggleispublic=asyncHandler(async (req,res)=>{
    const video=await Video.findById(req.query.videoId);
    if (!video){
        throw new ApiError(404,"Video not found")
    }
    video.isPublished=!video.isPublished;
    await video.save();
    return res.status(200).json(new ApiResponse(200,video,"Video isPublished updated successfully"))
})


export {registerVideo,updateVideo,deleteVideo,getUserVideos,getUserVideosByUsername,getVideoById,getAllVideos,updateVideoThumbnail,toggleispublic};