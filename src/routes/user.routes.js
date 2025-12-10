import { Router } from "express";
import {registerUser,loginUser,logout, changePassword, getCurrentUser, updateUserCoverImage,updateAccountDetails,updateUserAvatar,getUserChannelProfile,getWatchHistory,addWatchHistory,refreshAccessToken} from "../controllers/user.controller.js";
import {userValidatorLogin,userValidatorRegister} from "../middlewares/user.req.validator.js";
import {verifyJWT} from "../middlewares/auth.middleware.js"
import { upload } from "../middlewares/multer.middleware.js";
const router=Router();

router.route("/register").post(upload.fields([
    {
        name:"avatar",
        maxCount:1
    },
    {
        name:"coverImage",
        maxCount:1
    }
]),userValidatorRegister,registerUser)


router.route("/login").post(userValidatorLogin,loginUser)
router.route("/logout").get(verifyJWT,logout)
router.route("/changepassword").post(verifyJWT,changePassword)

router.route("/getUser").get(verifyJWT,getCurrentUser)
router.route("/updateaccount").post(verifyJWT,updateAccountDetails)
router.route("/updateavatar").post(
  verifyJWT,
  upload.fields([
    {
        name:"avatar",
        maxCount:1
        
    }
]),
  updateUserAvatar
);

router.route("/updatecoverimage").post(
  verifyJWT,
  upload.fields([
    {
        name:"coverImage",
        maxCount:1
    }
]),
  updateUserCoverImage
);

router.route("/addwatchhistory").post(verifyJWT,addWatchHistory)


router.route("/getuserchannelprofile").get(verifyJWT,getUserChannelProfile)
router.route("/getwatchhistory").get(verifyJWT,getWatchHistory)
router.route("/refreshaccesstoken").get(refreshAccessToken)




export default router;