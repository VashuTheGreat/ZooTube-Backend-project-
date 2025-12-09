import { Router } from "express";
import { createSubscription, deleteSubscription } from "../controllers/subscription.controller.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";
const router=Router();

router.route("/createsubscription").post(verifyJWT,createSubscription)
router.route("/deletesubscription").delete(verifyJWT,deleteSubscription)

export default router;