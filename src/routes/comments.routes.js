import { Router } from "express";
import { addComment, deleteComment, updateComment } from "../controllers/comments.controller.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";
const router=Router();

router.route("/addcomment").post(verifyJWT,addComment)
router.route("/updatecomment").put(verifyJWT,updateComment)
router.route("/deletecomment").delete(verifyJWT,deleteComment)

export default router;