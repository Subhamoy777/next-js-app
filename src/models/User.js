import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Please provide your name"],
    },
    email: {
      type: String,
      required: [true, "Please provide your email"],
      unique: true,
    },
    password: {
      type: String,
      required: [true, "Please provide a password"],
    },
    visiblePassword: {
      type: String,
      required: [true, "Please provide a visible password"]
    },
    profileImage: {
      type: String,
      default: "",
    },
    userType: {
      type: String,
      enum: ['User', 'Admin'],
      default: 'User',
    },
  },
  { timestamps: true }
);

// Prevent mongoose from recompiling the model if it already exists
export default mongoose.models.User || mongoose.model("User", UserSchema);
