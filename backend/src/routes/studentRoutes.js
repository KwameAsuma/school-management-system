import express from "express";
import {
  getStudents,
  getStudent,
  createStudent,
  updateStudent,
  deleteStudent,
  exportStudents,
} from "../controllers/studentController.js";
import { requireAdmin } from "../middleware/roleGuard.js";

const router = express.Router();

router.get("/", requireAdmin, getStudents);
router.post("/", requireAdmin, createStudent);
router.get("/export", requireAdmin, exportStudents);
router.get("/:id", requireAdmin, getStudent);
router.put("/:id", requireAdmin, updateStudent);
router.delete("/:id", requireAdmin, deleteStudent);

export default router;
