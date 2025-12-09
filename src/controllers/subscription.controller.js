import asyncHandler from '../utils/asyncHandler.js'
import ApiError from '../utils/ApiError.js';
import ApiResponse from '../utils/ApiResponse.js';
import Subscription from '../models/subscription.model.js';
import uploadOnCloudinary from '../utils/cloudnary.js';
import jwt from "jsonwebtoken"
import mongoose from "mongoose"

const createSubscription=asyncHandler(async(req,res)=>{
    // fetch owner from req.user._id
    // fetch content from req.body
    // if (!owner||!content) throw new ApiError(400,"Invalid Request");
    // create tweet
    const {channel}=req.body;
    // console.log(req.user)
    if (!channel) throw new ApiError(400,"Invalid Request");

    const subscription=await Subscription.create({
        subscriber:req.user?._id,
        channel:channel
    });


    return res.status(201).json(new ApiResponse(201,subscription,"Subscription created successfully"));

    
})

const deleteSubscription=asyncHandler(async(req,res)=>{
    // fetch subscription by id
    // delete subscription
    // return response
    const subscription=await Subscription.findByIdAndDelete(req.query.subscriptionId);
    if (!subscription){
        throw new ApiError(404,"Subscription not found")
    }
    return res.status(200).json(new ApiResponse(200,subscription,"Subscription deleted successfully"))

    
})


export {createSubscription,deleteSubscription};
