import { Router } from "express";
import { toggleCommentLike, toggleTweetLike, toggleVideoLike, getLikedVideos } from "../controllers/likes.controller.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";
const router=Router();

router.route("/togglecommentlike").post(verifyJWT,toggleCommentLike)
router.route("/toggletweetlike").post(verifyJWT,toggleTweetLike)
router.route("/togglevideolike").post(verifyJWT,toggleVideoLike)
router.route("/getlikedvideos").get(verifyJWT,getLikedVideos)

export default router;