
const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    itemName: {
      type: String,
      required: true,
      trim: true,
      lowercase: true
    },

    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5
    },

    comment: {
      type: String,
      required: true,
      trim: true
    },

    status: {
      type: String,
      enum: ["PENDING", "APPROVED", "REJECTED"],
      default: "PENDING"
    }
  },
  { timestamps: true }
);

// Prevent the same user from reviewing the same item twice
reviewSchema.index(
  { userId: 1, itemName: 1 },
  { unique: true }
);

module.exports = mongoose.model("Review", reviewSchema);
