import mongoose from "mongoose";

const commenstSchema=new mongoose.Schema({
    content:{
        type:String
    },
    video:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Video",
    },
    owner:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    }
});

const Comment=mongoose.model("Comment",commenstSchema);

export default Comment;