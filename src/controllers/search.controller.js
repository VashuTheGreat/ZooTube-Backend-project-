import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import Video from "../models/video.model.js";
import mongoose from "mongoose";
import axios from "axios";


// python recommender giving list of youtube videos ids
const search = asyncHandler(async (req, res) => {
    const { query } = req.query;
    console.log("Search query received:", query);
    
    // if (!query || query.trim() === '') {
    //     // If no query, return all videos
    //     const videos_details = await Video.find({})
    //         .populate('owner', 'fullName username avatar')
    //         .sort({ createdAt: -1 })
    //         .limit(100);
    //     console.log("Returning all videos, count:", videos_details.length);
    //     return res.status(200).json(new ApiResponse(200, videos_details, "All videos fetched"));
    // }

    // // Search in title and description (case-insensitive)
    // const videos_details = await Video.find({ 
    //     $or: [
    //         { title: { $regex: query, $options: 'i' } },
    //         { description: { $regex: query, $options: 'i' } }
    //     ]
    // })
    // .populate('owner', 'fullName username avatar')
    // .sort({ createdAt: -1 })
    // .limit(100);

    // console.log("Search results for '" + query + "', count:", videos_details.length);
    // res.status(200).json(new ApiResponse(200, videos_details, "Search results fetched"));
    axios.get(`http://127.0.0.1:8000/predict?query=${query}`)
    .then((data)=>{
        console.log(data.data);
        res.status(200).json(new ApiResponse(200,data.data,"recommendations fetched"))
    })
    
});

export { search };
