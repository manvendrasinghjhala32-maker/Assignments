const ReviewModel = require("../model/reviewModel");

async function createReview(data) {
  const alreadyReviewed = await ReviewModel.findOne({
    reviewerName: data.reviewerName,
    title: data.title,
  });
  if (alreadyReviewed) {
    throw new Error("Duplicate review");
  }

  const review = await ReviewModel.create(data);
  return review;
}

async function getReviews({ 
    status, 
    page = 1, 
    limit = 10, 
    sortBy }) {

  const filter = {};
  if (status) filter.status = status;

  let sort = {};
  if (sortBy) {
    const [field, order] = sortBy.split(":");
    if (["rating", "createdAt"].includes(field)) {
      sort[field] = order === "desc" ? -1 : 1;
    }
  }

  const [reviews, total] = await Promise.all([
    ReviewModel.find(filter)
      .sort(sort)
      .skip((page - 1) * limit)
      .limit(limit),
    ReviewModel.countDocuments(filter),
  ]);

  return {
    reviews,
    total,
    page,
    totalPages: Math.ceil(total / limit),
  };
}

async function updateReview(id, data) {
  const review = await ReviewModel.findByIdAndUpdate(id, data, { new: true });
  if (!review) 
    throw new Error("Review not found");
  return review;
}

module.exports = { createReview, getReviews, updateReview };
