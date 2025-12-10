
import { Router } from "express";



import {   createPlaylist,
    getUserPlaylists,
    getPlaylistById,
    addVideoToPlaylist,
    removeVideoFromPlaylist,
    deletePlaylist,
    updatePlaylist} from "../controllers/playlist.controller.js";


import { verifyJWT } from "../middlewares/auth.middleware.js";
const router=Router();


router.route("/createplaylist").post(verifyJWT,createPlaylist)
router.route("/getuserplaylists").get(verifyJWT,getUserPlaylists)
router.route("/getplaylistbyid").get(verifyJWT,getPlaylistById)
router.route("/addvideoplaylist").post(verifyJWT,addVideoToPlaylist)
router.route("/removevideoplaylist").post(verifyJWT,removeVideoFromPlaylist)
router.route("/deleteplaylist").delete(verifyJWT,deletePlaylist)
router.route("/updateplaylist").post(verifyJWT,updatePlaylist)

export default router;