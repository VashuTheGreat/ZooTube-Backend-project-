import mongoose from 'mongoose'
import mongooseAggregatePaginate from 'mongoose-aggregate-paginate-v2';


const videoSchema=new mongoose.Schema({
    videoFile:{
        type:String,// url of video
        required:true,
       

    },
    owner:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true,
        
    },
    thumbnail:{
        type:String, // url of thumbnail
        required:true,
       
        trim:true,
    },
   
    title:{
        type:String, //cloudanary url
        required:true,

    },
    description:{
        type:String,
        required:true

    },
    duration:{
       type:Number,
        required:true
    },

    views:{
        type:Number,
        default:0
    },
    isPublic:{
        type:Boolean,
        default:true

    }


},{timestamps:true})



videoSchema.plugin(mongooseAggregatePaginate)

const Video=mongoose.model("Video",videoSchema);


export default Video;