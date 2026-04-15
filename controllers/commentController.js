import Comment from "../models/Comment.js";

// CREATE COMMENT
export const createComment = async (req, res) => {
  const comment = await Comment.create({
    text: req.body.text,     // comment text
    user: req.user._id,      // user relation
    post: req.body.postId,   // post relation
  });

  res.json(comment);
};

// GET COMMENTS
export const getComments = async (req, res) => {
  const comments = await Comment.find({
    post: req.params.postId, // filter by post
  })
    .populate("user", "name")
    .populate("post", "title");

  res.json(comments);
};

// UPDATE COMMENT
export const updateComment = async (req, res) => {
  const comment = await Comment.findById(req.params.id);

  // check exists
  if (!comment) {
    return res.status(404).json({ message: "Comment not found" });
  }

  // OWNER OR ADMIN
  if (
    comment.user.toString() !== req.user._id.toString() &&
    req.user.role !== "admin"
  ) {
    return res.status(403).json({ message: "Not allowed" });
  }

  // update text
  comment.text = req.body.text || comment.text;

  const updated = await comment.save();

  res.json(updated);
};

// DELETE COMMENT
export const deleteComment = async (req, res) => {
  const comment = await Comment.findById(req.params.id);

  if (!comment) {
    return res.status(404).json({ message: "Comment not found" });
  }

  // OWNER OR ADMIN
  if (
    comment.user.toString() !== req.user._id.toString() &&
    req.user.role !== "admin"
  ) {
    return res.status(403).json({ message: "Not allowed" });
  }

  await comment.deleteOne();

  res.json({ message: "Comment deleted" });
};