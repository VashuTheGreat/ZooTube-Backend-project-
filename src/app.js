import express from 'express'
import cors from 'cors'
import cookieParser from "cookie-parser"

const app=express();

app.use(cors({
    origin:process.env.CORS_ORIGIN,credentials:true
}));
app.use(cookieParser())
app.use(express.urlencoded({extended:true,limit:"16kb"}))// extended true bole to or obj ke under obj de pate h and ye url me jo data hota h usko deta h
app.use(express.json({limit:"16kb"})) // asa no ho ki kitne bhi json bhej de
app.use(express.static("public"))


app.use("/",(req,res)=>{
    res.status(200).json({message:"Hello World"})
})


export default app;