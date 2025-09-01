import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,          // remove spaces before/after name
    },
    email: {
      type: String,
      required: true,
      unique: true,        // prevent duplicate users
      lowercase: true,     // store all emails in lowercase
    },
    password: {
      type: String,
      required: true,
      minlength: 6,        // ensure password length
    },
    listing: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Listing",
      },
    ],
    booking: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Booking",    // 🔹 Changed from "Listing" → "Booking"
      },
    ],
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);

export default User;
