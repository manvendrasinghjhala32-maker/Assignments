const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema({
  title: { 
    type: String, 
    required: true, 
    trim: true, 
    minlength: 3, 
    maxlength: 80 
  },

  comment: {
    type: String, 
    required: true, 
    trim: true, 
    minlength: 10, 
    maxlength: 500
  },

  rating: {
    type: Number, 
    required: true, 
    min: 1, 
    max: 5 
  },

  reviewerName: {
    type: String, 
    required: true, 
    trim: true, 
    minlength: 2, 
    maxlength: 50 
  },

  status: {
    type: String, 
    enum: ["pending", "approved", "rejected"], 
    default: "pending" 
  },

  createdAt: { 
    type: Date, 
    default: Date.now 
  }
});

module.exports = mongoose.model("Review", reviewSchema);
