const reviewService = require("../service/reviewService");

async function createReview(req, res) {
  try {
    const review = await reviewService.createReview(req.body);
    res.status(201).json({
        success: true, 
        message: "Review created", 
        data: review 
    });
  } 
  catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
}

async function getReviews(req, res) {
  try {
    const result = await reviewService.getReviews(req.query);
    res.status(200).json({
        success: true, 
        message: "Reviews fetched", 
        data: result 
    });
  } 
  catch (err) {
    res.status(500).json({ success: false, message: "Internal server error" });
  }
}

async function updateReview(req, res) {
  try {
    const review = await reviewService.updateReview(req.params.id, req.body);
    res.status(200).json({ 
        success: true, 
        message: "Review updated", 
        data: review 
    });
  } 
  catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
}
module.exports = { createReview, getReviews, updateReview };

