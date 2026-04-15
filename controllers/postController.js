import Post from "../models/Post.js";

// CREATE POST
export const createPost = async (req, res) => {
  // create post with logged-in user
  const post = await Post.create({
    title: req.body.title,       // title from body
    content: req.body.content,   // content from body
    user: req.user._id,          // logged user id (relation)
  });

  res.json(post); // return created post
};

// GET ALL POSTS
export const getPosts = async (req, res) => {
  // fetch all posts + user info
  const posts = await Post.find().populate("user", "name email");

  res.json(posts);
};

// UPDATE POST
export const updatePost = async (req, res) => {
  // find post by id
  const post = await Post.findById(req.params.id);

  // check haddii post jiro
  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  // OWNER CHECK → only owner or admin
  if (
    post.user.toString() !== req.user._id.toString() && // haddii userka ma ahan owner
    req.user.role !== "admin" // sidoo kale ma ahan admin
  ) {
    return res.status(403).json({ message: "Not allowed" });
  }

  // update fields
  post.title = req.body.title || post.title;       // haddii title la siiyey update
  post.content = req.body.content || post.content; // haddii content la siiyey update

  // save updated post
  const updated = await post.save();

  res.json(updated);
};

// DELETE POST
export const deletePost = async (req, res) => {
  // find post
  const post = await Post.findById(req.params.id);

  // haddii post jiro
  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  // OWNER OR ADMIN CHECK
  if (
    post.user.toString() !== req.user._id.toString() &&
    req.user.role !== "admin"
  ) {
    return res.status(403).json({ message: "Not allowed" });
  }

  // delete post
  await post.deleteOne();

  res.json({ message: "Post deleted" });
};