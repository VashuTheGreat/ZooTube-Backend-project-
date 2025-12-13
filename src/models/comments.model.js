import mongoose from "mongoose";

// this is the comment schema
const commenstSchema=new mongoose.Schema({
    content:{
        type:String
    },
    video:{
        type:mongoose.Schema.Types.ObjectId, // just like foriegn key reference of another collection
        ref:"Video",
    },
    owner:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    }
});

const Comment=mongoose.model("Comment",commenstSchema); // initialising the comment model here

export default Comment;