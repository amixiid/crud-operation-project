import express from "express";
import {
  createComment,
  getComments,
  updateComment,
  deleteComment,
} from "../controllers/commentController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// create comment
router.post("/", protect, createComment);

// get comments
router.get("/:postId", getComments);

// update comment
router.put("/:id", protect, updateComment);

// delete comment
router.delete("/:id", protect, deleteComment);

export default router;