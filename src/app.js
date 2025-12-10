import express from 'express'
import cors from 'cors'
import errorHandler from './middlewares/err.middleware.js';
import cookieParser from "cookie-parser"

const app=express();

app.use(cors({
    origin:['http://localhost:5173','http://localhost:5174']
    ,credentials:true
}));
app.use(cookieParser())
app.use(express.urlencoded({extended:true,limit:"16kb"}))// extended true bole to or obj ke under obj de pate h and ye url me jo data hota h usko deta h
app.use(express.json({limit:"16kb"})) // asa no ho ki kitne bhi json bhej de
app.use(express.static("public"))




// routes import

import userRouter from "./routes/user.routes.js"
import videoRouter from "./routes/video.routes.js"
import tweetRouter from "./routes/tweet.routes.js"
import subscriptionRouter from "./routes/subscription.routes.js"
import commentRouter from "./routes/comments.routes.js"
import likesRouter from "./routes/likes.routes.js"
import playlistRouter from "./routes/playlist.routes.js"
import searchRouter from "./routes/search.routes.js"
app.use("/api/v1/users",userRouter)
app.use("/api/v1/videos",videoRouter)
app.use("/api/v1/tweets",tweetRouter)
app.use("/api/v1/subscriptions",subscriptionRouter)
app.use("/api/v1/comments",commentRouter)
app.use("/api/v1/likes",likesRouter)
app.use("/api/v1/playlists",playlistRouter)
app.use("/api/v1/search",searchRouter)

app.use(errorHandler)
app.use("/",(req,res)=>{
    res.status(200).json({message:"Hello World"})
})


export default app;