import mongoose from "mongoose";

// comment schema
const commentSchema = new mongoose.Schema(
  {
    // text comment
    text: String,

    // relation → user (qofka qoray)
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    // relation → post (postka lagu qoray)
    post: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Post",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Comment", commentSchema);