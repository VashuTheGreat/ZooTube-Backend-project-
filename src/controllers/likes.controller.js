import Like from "../models/likes.model.js";
import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";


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
// const likedVideos = await Like.aggregate([
//     {
//         $match: {
//             likedBy: new mongoose.Types.ObjectId(req.user._id) // convert to ObjectId
//         }
//     },
//     {
//         $lookup: {
//             from: "videos",
//             localField: "video",
//             foreignField: "_id",
//             as: "videoDetails"
//         }
//     },
//     { $unwind: "$videoDetails" },
//     { $replaceRoot: { newRoot: "$videoDetails" } }
// ]);
const likes = await Like.find({
    likedBy: req.user._id,
    video: { $exists: true } // sirf wo jisme video field hai
});
    // const likedVideos=await Video.find({_id:{$in:likes.map(like=>like.video)}})
    return res.status(200).json(new ApiResponse(200,likes,"Liked videos found"))
    //TODO: get all liked videos
})

export {
    toggleCommentLike,
    toggleTweetLike,
    toggleVideoLike,
    getLikedVideos
}