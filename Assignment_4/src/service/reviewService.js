const Review = require("../model/reviewModel");

async function createReview(data) {
  const review = new Review(data);
  await review.save();
  return review;
}

async function getReviews({ status, minRating, page, limit }) {
  const filter = {};
  if (status) filter.status = status;
  if (minRating) filter.rating = { 
    $gte: minRating 
};

  const reviews = await Review.find(filter).skip((page - 1) * limit).limit(limit);
  const total = await Review.countDocuments(filter);

  return { reviews, total, page, totalPages: Math.ceil(total / limit) };
}

async function getSingleReview(id) {
  const review = await Review.findById(id);
  if (!review) 
    throw { status: 404, message: "Review not found" };
  return review;
}

async function updateReview(id, data) {
  const review = await Review.findById(id);
  if (!review) 
    throw { status: 404, message: "Review not found" };

  Object.assign(review, data);
  await review.save();
  return review;
}

async function deleteReview(id) {
  const review = await Review.findByIdAndDelete(id);
  if (!review) 
    throw { status: 404, message: "Review not found" };
  return review;
}

async function approveReview(id) {
  const review = await Review.findById(id);
  if (!review) 
    throw { status: 404, message: "Review not found" };
  if (review.status === "approved") 
    throw { status: 400, message: "Review is already approved" };

  review.status = "approved";
  await review.save();
  return review;
}

module.exports = { 
    createReview, 
    getReviews, 
    getSingleReview, 
    updateReview,
    deleteReview, 
    approveReview 
};
