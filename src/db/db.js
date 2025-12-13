import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";
import express from "express"
const app=express();
const PORT=process.env.PORT

// connecting mongodb
async function connectDB(){


    
try{
 const connectionInstance=await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
 console.log(`\n MongoDB connected !! DB HOST: ${connectionInstance.connection.host}, \n${connectionInstance.connection.host}`)


}
catch(err){
    console.log("ERROR:",err);
    process.exit(1);

}

}


export default connectDB;
