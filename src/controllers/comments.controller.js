import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import Comment from "../models/comments.model.js";
import uploadOnCloudinary from "../utils/cloudnary.js";
import jwt from "jsonwebtoken"
import mongoose from "mongoose"


const addComment=asyncHandler(async(req,res)=>{
    const {content,video_id,owner_id}=req.body;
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


export {addComment,updateComment,deleteComment};

