import express from "express";
import {
  createPost,
  getPosts,
  updatePost,
  deletePost,
} from "../controllers/postController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// create post
router.post("/", protect, createPost);

// get all posts
router.get("/", getPosts);

// update post
router.put("/:id", protect, updatePost);

// delete post
router.delete("/:id", protect, deletePost);

export default router;