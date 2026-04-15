import mongoose from "mongoose";

// create post schema
const postSchema = new mongoose.Schema(
  {
    // title post
    title: String,

    // content post
    content: String,

    // relation → user (qofka qoray)
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // link to user
    },
  },
  { timestamps: true }
);

export default mongoose.model("Post", postSchema);