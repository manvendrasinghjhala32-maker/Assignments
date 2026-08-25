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
  const data = await reviewService.getReviews(req.query);
  res.status(200).json({ 
    success: true, 
    message: "Reviews fetched", 
    data 
});
}

async function getSingleReview(req, res) {
  try {
    const review = await reviewService.getSingleReview(req.params.id);
    res.status(200).json({ 
        success: true, 
        message: "Review fetched", 
        data: review 
    });
  } 
  catch (err) {
    res.status(err.status || 400).json({ success: false, message: err.message });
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
    res.status(err.status || 400).json({ success: false, message: err.message });
  }
}

async function deleteReview(req, res) {
  try {
    const review = await reviewService.deleteReview(req.params.id);
    res.status(200).json({ 
        success: true, 
        message: "Review deleted", 
        data: review 
    });
  } 
  catch (err) {
    res.status(err.status || 400).json({ success: false, message: err.message });
  }
}

async function approveReview(req, res) {
  try {
    const review = await reviewService.approveReview(req.params.id);
    res.status(200).json({ 
        success: true, 
        message: "Review approved", 
        data: review 
    });
  }
  catch (err) {
    res.status(err.status || 400).json({ success: false, message: err.message });
  }
}

module.exports = { 
    createReview, 
    getReviews, 
    getSingleReview, 
    updateReview, 
    deleteReview, 
    approveReview 
};
