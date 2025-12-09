import { Router } from "express";

import { verifyJWT } from "../middlewares/auth.middleware.js";
import { createTweet,deleteTweet,updateTweet,getTweet,getTweetById,getAllTweets } from "../controllers/tweet.controllers.js";
const router=Router();



router.route("/createtweet").post(verifyJWT,createTweet)
router.route("/updatetweet").put(verifyJWT,updateTweet)
router.route("/deletetweet").delete(verifyJWT,deleteTweet)
router.route("/gettweets").get(verifyJWT,getTweet)
router.route("/gettweetbyid").get(verifyJWT,getTweetById)
router.route("/getalltweets").get(verifyJWT,getAllTweets)

export default router;