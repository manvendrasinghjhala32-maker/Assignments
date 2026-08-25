const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "title is required"],
    minlength: [3, "title must be atleast 3 characters"],
    maxlength: [80, "title must be atmost 80 characters"],
    trim: true,
  },
  
  comment: {
    type: String,
    required: [true, "comment is required"],
    minlength: [10, "comment must be atleast 10 characters"],
    maxlength: [500, "comment must be atmost 500 characters"],
    trim: true,
    validate: {
      validator: (val) => val.trim().length > 0,
      message: "comment cannot be empty or spaces only",
    },
  },

  rating: {
    type: Number,
    required: [true, "rating is required"],
    min: [1, "rating must be atleast 1"],
    max: [5, "rating must be atmost 5"],
    validate: {
      validator: Number.isInteger,
      message: "rating must be a whole number",
    },
  },

  reviewerName: {
    type: String,
    required: [true, "reviewerName is required"],
    minlength: [2, "reviewerName must be atleast 2 characters"],
    maxlength: [50, "reviewerName must be atmost 50 characters"],
    trim: true,
  },

  status: {
    type: String,
    enum: {
      values: ["pending", "approved", "rejected"],
      message: "{VALUE} is not a valid status",
    },
    default: "pending",
  },

  isVerifiedPurchase: {
    type: Boolean,
    default: false,
  },

  helpfulCount: {
    type: Number,
    default: 0,
    min: [0, "helpfulCount cannot be negative"],
  },

}, { timestamps: true });

module.exports = mongoose.model("review", reviewSchema);
