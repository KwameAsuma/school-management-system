import express from "express";
import {
  getAnnouncements,
  createAnnouncement,
  updateAnnouncement,
  toggleAnnouncement,
} from "../controllers/announcementController.js";
import { requireAuth } from "../middleware/auth.js";
import { requireAdmin } from "../middleware/roleGuard.js";

const router = express.Router();

router.get("/", requireAuth, getAnnouncements);
router.post("/", requireAdmin, createAnnouncement);
router.put("/:id", requireAdmin, updateAnnouncement);
router.patch("/:id/toggle", requireAdmin, toggleAnnouncement);

export default router;
