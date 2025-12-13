import asyncHandler from '../utils/asyncHandler.js'
import ApiError from '../utils/ApiError.js';
import ApiResponse from '../utils/ApiResponse.js';
import Tweet from '../models/tweets.model.js';
import User from '../models/user.model.js';

import mongoose from "mongoose"

const createTweet=asyncHandler(async(req,res)=>{
    // fetch owner from req.user._id
    // fetch content from req.body
    // if (!owner||!content) throw new ApiError(400,"Invalid Request");
    // create tweet
    const {content}=req.body;
    // console.log(req.user)
    if (!content) throw new ApiError(400,"Invalid Request");

    const tweet=await Tweet.create({
        owner:req.user?._id,
        content
    });


    return res.status(201).json(new ApiResponse(201,tweet,"Tweet created successfully"));

    
})

const getTweet=asyncHandler(async(req,res)=>{
// firstly take user id from req
    // aggreation to fetch the videos from n number to m
    // send videos detail to frontend

    const user_id=req.user?._id;

    const from=parseInt(req.query?.from);
    const to=parseInt(req.query?.to);

    if(isNaN(from)||isNaN(to)) throw new ApiError(400,"from and to are required");


    // wo videos jo sirf user_id ki ho
    const tweets_details=await Tweet.aggregate([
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
            $limit:to - from +1 // adding limit from to 
        }
    ]);


    res.status(200).json(new ApiResponse(200,tweets_details,"Tweets fetched "))


})



const getTweetById=asyncHandler(async (req,res)=>{
    // console.log(req.query)
    const tweet=await Tweet.findById(req.query.tweetId);
    if (!tweet){
        throw new ApiError(404,"Tweet not found")
    }
    return res.status(200).json(new ApiResponse(200,tweet,"Tweet fetched successfully"))
})

// geting users all tweets by user_id
const getAllTweets=asyncHandler(async (req,res)=>{
    // firstly take user id from req
    // aggreation to fetch the videos from n number to m
    // send videos detail to frontend

    const user_id=req.query?.userId;

    const from=parseInt(req.query?.from);
    const to=parseInt(req.query?.to);

    if(isNaN(from)||isNaN(to)) throw new ApiError(400,"from and to are required");


    // wo videos jo sirf user_id ki ho
    const tweets_details=await Tweet.aggregate([
        {
           $match:{
            owner:new mongoose.Types.ObjectId(user_id)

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
        }
    ]);

console.log(tweets_details)
    res.status(200).json(new ApiResponse(200,tweets_details,"Tweets fetched "))


})





const updateTweet=asyncHandler(async(req,res)=>{
    // fetch tweet by id
    // update tweet
    // return response


    const content=req.body.content;
    if (!content) throw new ApiError(400,"Invalid Request");
console.log(req.query)
    const tweet=await Tweet.findById(req.query.tweetId);
    if (!tweet) throw new ApiError(404,"Tweet not found");
    
    tweet.content=content;
    await tweet.save();
    return res.status(200).json(new ApiResponse(200,tweet,"Tweet updated successfully"));
    
})

const deleteTweet=asyncHandler(async(req,res)=>{
    // fetch tweet by id
    // delete tweet
    // return response
    const user_id=req.user?._id;

    const tweet=await Tweet.findById(req.query.tweetId);
    if (!tweet){
        throw new ApiError(404,"Tweet not found")
    }
    if (tweet.owner.toString()!==user_id.toString()){
        throw new ApiError(401,"Unauthorized")
    }
    await tweet.deleteOne();
    return res.status(200).json(new ApiResponse(200,tweet,"Tweet deleted successfully"))

    
})

const getTweetsByUsername = asyncHandler(async (req, res) => {
    const { username } = req.query;
    
    if (!username) throw new ApiError(400, "username is required");

    const user = await User.findOne({ username: username.toLowerCase() });
    if (!user) throw new ApiError(404, "User not found");

    const tweets = await Tweet.find({ owner: user._id })
        .populate('owner', 'fullName username avatar')
        .sort({ createdAt: -1 });

    res.status(200).json(new ApiResponse(200, tweets, "User tweets fetched"));
});

export {createTweet,getTweet,getTweetsByUsername,updateTweet,deleteTweet,getTweetById,getAllTweets};
