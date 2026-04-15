import express from "express";
import { getUsers, deleteUser } from "../controllers/userController.js";
import { protect } from "../middleware/authMiddleware.js";
import { isAdmin } from "../middleware/roleMiddleware.js";

const router = express.Router();

// get all users (admin only)
router.get("/", protect, isAdmin, getUsers);

// delete user (admin only)
router.delete("/:id", protect, isAdmin, deleteUser);

export default router;