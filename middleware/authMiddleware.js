// import JWT
import jwt from "jsonwebtoken";

// import User model
import User from "../models/User.js";

// protect routes
export const protect = async (req, res, next) => {
  let token;

  // check header haddii uu leeyahay Bearer token
  if (req.headers.authorization?.startsWith("Bearer")) {
    try {
      // ka jar "Bearer "
      token = req.headers.authorization.split(" ")[1];

      // verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // hel user data
      req.user = await User.findById(decoded.id).select("-password");

      // u gudub routeka xiga
      next();
    } catch (error) {
      res.status(401).json({ message: "Not authorized" });
    }
  }

  // haddii token ma jiro
  if (!token) {
    res.status(401).json({ message: "No token" });
  }
};