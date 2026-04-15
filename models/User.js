// import mongoose
import mongoose from "mongoose";

// import bcrypt si password loo hash gareeyo
import bcrypt from "bcryptjs";

// create schema user
const userSchema = new mongoose.Schema(
  {
    // magaca user
    name: {
      type: String,
      required: true,
    },

    // email user
    email: {
      type: String,
      required: true,
      unique: true, // lama celin karo
    },

    // password user
    password: {
      type: String,
      required: true,
    },

    // role user (admin ama user)
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
  },
  {
    timestamps: true, // createdAt + updatedAt
  }
);

// middleware → ka hor save hash password
userSchema.pre("save", async function (next) {
  // haddii password la badalin skip
  if (!this.isModified("password")) return next();

  // hash password
  this.password = await bcrypt.hash(this.password, 10);
});

// function compare password (login)
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// export model
export default mongoose.model("User", userSchema);