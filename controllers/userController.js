import User from "../models/User.js";

// GET ALL USERS (ADMIN ONLY)
export const getUsers = async (req, res) => {
  const users = await User.find().select("-password"); // hide password
  res.json(users);
};

// DELETE USER (ADMIN)
export const deleteUser = async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  await user.deleteOne();

  res.json({ message: "User deleted" });
};