import mongoose from "mongoose";

const SubscriptionSchema=new mongoose.Schema({
    subscriber:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },
    channel:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Channel"
    },

},{timestamps:true})

const Subscription=mongoose.model("Subscription",SubscriptionSchema)

export default Subscription;