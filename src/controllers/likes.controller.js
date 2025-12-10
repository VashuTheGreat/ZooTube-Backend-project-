import Like from "../models/likes.model.js";
import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import Video from "../models/video.model.js";
import mongoose from "mongoose";


const toggleVideoLike = asyncHandler(async (req, res) => {
    const {videoId} = req.query;
    if (!videoId) throw new ApiError(400,"Invalid Request");
    const like=await Like.findOne({video:videoId,likedBy:req.user._id})
    if (like){
        await like.deleteOne()
        return res.status(200).json(new ApiResponse(200,like,"Like removed"))
    }
    const newLike=await Like.create({video:videoId,likedBy:req.user._id})
    return res.status(200).json(new ApiResponse(200,newLike,"Like found"))
    //TODO: toggle like on video
})

const toggleCommentLike = asyncHandler(async (req, res) => {
    const {commentId} = req.query
    if (!commentId) throw new ApiError(400,"Invalid Request");
    const like=await Like.findOne({comment:commentId,likedBy:req.user._id})
    if (like){
        await like.deleteOne()
        return res.status(200).json(new ApiResponse(200,like,"Like removed"))
    }
    const newLike=await Like.create({comment:commentId,likedBy:req.user._id})
    return res.status(200).json(new ApiResponse(200,newLike,"Like found"))
    //TODO: toggle like on comment

})

const toggleTweetLike = asyncHandler(async (req, res) => {
    const {tweetId} = req.query
    if (!tweetId) throw new ApiError(400,"Invalid Request");
    const like=await Like.findOne({tweet:tweetId,likedBy:req.user._id})
    if (like){
        await like.deleteOne()
        return res.status(200).json(new ApiResponse(200,like,"Like removed"))
    }
    const newLike=await Like.create({tweet:tweetId,likedBy:req.user._id})
    return res.status(200).json(new ApiResponse(200,newLike,"Like found"))
    //TODO: toggle like on tweet
}
)
const getLikedVideos = asyncHandler(async (req, res) => {
    const likedVideos = await Like.find({
        likedBy: req.user._id,
        video: { $exists: true, $ne: null }
    });

    console.log(likedVideos)
    const videos = await Video.find({
        _id: { $in: likedVideos.map(like => like.video) }
    })
    console.log(videos)
    return res.status(200).json(new ApiResponse(200, videos, "Liked videos found"));
});

export {
    toggleCommentLike,
    toggleTweetLike,
    toggleVideoLike,
    getLikedVideos
}