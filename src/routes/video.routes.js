import { Router } from "express";
import { registerVideo,getUserVideos,getUserVideosByUsername,getAllVideos,getVideoById,updateVideo,deleteVideo,toggleispublic,updateVideoThumbnail } from "../controllers/video.controller.js";
import { upload } from "../middlewares/multer.middleware.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";
const router=Router();



router.route("/register").post(upload.fields([
    {
        name:"Video",
        maxCount:1
    },
    {
        name:"Thumbnail",
        maxCount:1
    }
]),verifyJWT,registerVideo);


router.route("/getvideo").get(
    verifyJWT,
    getUserVideos
);

router.route("/getallvideos").get(
    getAllVideos
);

router.route("/getvideobyusername").get(
    getUserVideosByUsername
);

router.route("/getvideoById").get(
    getVideoById
);

router.route("/updateVideo").put(
    verifyJWT,
    updateVideo
);

router.route("/deleteVideo").delete(
    verifyJWT,
    deleteVideo
);

router.route("/toggleispublic").put(
    verifyJWT,
    toggleispublic
);

router.route("/updateVideoThumbnail").put(
    upload.fields([
        {
            name:"Thumbnail",
            maxCount:1
        }
    ]),
    verifyJWT,
    updateVideoThumbnail
);


export default router;