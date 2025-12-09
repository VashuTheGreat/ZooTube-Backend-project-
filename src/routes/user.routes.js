import { Router } from "express";
import {registerUser,loginUser,logout, changePassword, getCurrentUser, updateUserCoverImage,updateAccountDetails,updateUserAvatar,getUserChannelProfile,getWatchHistory} from "../controllers/user.controller.js";
import {userValidatorLogin,userValidatorRegister} from "../middlewares/user.req.validator.js";
import {verifyJWT} from "../middlewares/auth.middleware.js"
import { upload } from "../middlewares/multer.middleware.js";
const router=Router();

router.route("/register").post(upload.fields([
    {
        name:"avatar",
        
    },
    {
        name:"coverImage"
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
        
    }
]),
  updateUserAvatar
);

router.route("/updatecoverimage").post(
  verifyJWT,
  upload.fields([
    {
        name:"coverImage"
    }
]),
  updateUserCoverImage
);


router.route("/getuserchannelprofile").get(verifyJWT,getUserChannelProfile)
router.route("/getwatchhistory").get(verifyJWT,getWatchHistory)




export default router;