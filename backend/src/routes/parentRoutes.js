import express from "express";
import { getMyChildren } from "../controllers/parentController.js";
import { requireParent } from "../middleware/roleGuard.js";

const router = express.Router();

router.get("/my-children", requireParent, getMyChildren);

export default router;
