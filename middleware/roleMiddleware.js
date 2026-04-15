// check admin role
export const isAdmin = (req, res, next) => {
  // haddii user admin yahay
  if (req.user && req.user.role === "admin") {
    next(); // allow
  } else {
    res.status(403).json({ message: "Admin only" });
  }
};