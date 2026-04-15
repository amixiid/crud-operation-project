import User from "../models/User.js";
import jwt from "jsonwebtoken";

// generate token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
};

// register user
export const register = async (req, res) => {
  const { name, email, password } = req.body;

  // create user
  const user = await User.create({ name, email, password });

  res.json({
    _id: user._id,
    token: generateToken(user._id),
  });
};

// login user
export const login = async (req, res) => {
  const { email, password } = req.body;

  // find user
  const user = await User.findOne({ email });

  // check password
  if (user && (await user.matchPassword(password))) {
    res.json({
      _id: user._id,
      token: generateToken(user._id),
    });
  } else {
    res.status(401).json({ message: "Invalid credentials" });
  }
};