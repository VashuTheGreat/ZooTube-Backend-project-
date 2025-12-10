import { Router } from "express";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import { createPlaylist, getUserPlaylists, getPlaylistsByUsername, getPlaylistById, addVideoToPlaylist, removeVideoFromPlaylist, deletePlaylist, updatePlaylist } from "../controllers/playlist.controller.js";

const router = Router();

router.route("/createplaylist").post(verifyJWT, createPlaylist);
router.route("/getuserplaylists").get(getUserPlaylists);
router.route("/getplaylistsbyusername").get(getPlaylistsByUsername);
router.route("/getplaylistbyid").get(getPlaylistById);
router.route("/addvideoplaylist").post(verifyJWT, addVideoToPlaylist);
router.route("/removevideoplaylist").post(verifyJWT, removeVideoFromPlaylist);
router.route("/deleteplaylist").delete(verifyJWT, deletePlaylist);
router.route("/updateplaylist").post(verifyJWT, updatePlaylist);

export default router;