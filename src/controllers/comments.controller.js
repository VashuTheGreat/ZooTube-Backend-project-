import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import Comment from "../models/comments.model.js";
import mongoose from "mongoose";


const addComment=asyncHandler(async(req,res)=>{
    const owner_id=req.user?._id
    const {content,video_id}=req.body;
    if (!content||!video_id||!owner_id) throw new ApiError(400,"Invalid Request");

    const comment=await Comment.create({
        content,
        video:video_id,
        owner:owner_id
    });

    return res.status(201).json(new ApiResponse(201,comment,"Comment added successfully"));


})

const updateComment=asyncHandler(async(req,res)=>{
    const {content,comment_id}=req.body;

    if (!content||!comment_id) throw new ApiError(400,"Invalid Request");
    const comment=await Comment.findById(comment_id);
    if (!comment) throw new ApiError(404,"Comment not found");
    comment.content=content;
    await comment.save();
    return res.status(200).json(new ApiResponse(200,comment,"Comment updated successfully"));
})

const deleteComment=asyncHandler(async(req,res)=>{
    const comment=await Comment.findByIdAndDelete(req.query.commentId);
    if (!comment){
        throw new ApiError(404,"Comment not found")
    }
    return res.status(200).json(new ApiResponse(200,comment,"Comment deleted successfully"))
})

const getVideoComments=asyncHandler(async(req,res)=>{
    const {videoId}=req.query;
    if (!videoId) throw new ApiError(400,"Video ID is required");

    const comments=await Comment.aggregate([
        {
            $match:{
                video:new mongoose.Types.ObjectId(videoId)
            }
        },
        {
            $lookup:{
                from:"users",
                localField:"owner",
                foreignField:"_id",
                as:"owner",
                pipeline:[
                    {
                        $project:{
                            fullName:1,
                            username:1,
                            avatar:1
                        }
                    }
                ]
            }
        },
        {
            $addFields:{
                owner:{
                    $first:"$owner"
                }
            }
        },
        {
            $sort:{createdAt:-1} // sorting in decending order lastest video first
        }
    ]);

    return res.status(200).json(new ApiResponse(200,comments,"Comments fetched successfully"));
})


export {addComment,updateComment,deleteComment,getVideoComments};


