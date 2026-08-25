const Joi = require("joi");
const mongoose = require("mongoose");

// 1. createReviewSchema (body)
// For POST /createReview
const createReviewSchema = Joi.object({
  title: Joi.string().trim().min(3).max(80).required(),
  comment: Joi.string().trim().min(10).max(500).required(),
  rating: Joi.number().integer().min(1).max(5).required(),
  reviewerName: Joi.string().trim().min(2).max(50).required(),
}).options({ stripUnknown: true }); // remove extra fields

// 2. getReviewsSchema (query)
// For GET /getReviews
const getReviewsSchema = Joi.object({
  status: Joi.string().valid("pending", "approved", "rejected"),
  minRating: Joi.number().min(1).max(5),
  maxRating: Joi.number().min(1).max(5).greater(Joi.ref("minRating")),
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(20).default(10),
  sortBy: Joi.string().pattern(/^(rating|createdAt):(asc|desc)$/)
});


// 3. reviewIdSchema (params)
// For routes with :id
const reviewIdSchema = Joi.object({
  id: Joi.string().custom((value, helpers) => {
    if (!mongoose.Types.ObjectId.isValid(value)) {
      return helpers.error("any.invalid");
    }
    return value;
  }).required(),
});

// 4. updateReviewSchema (body)
// For PATCH /updateReview/:id
const updateReviewSchema = Joi.object({
  title: Joi.string().trim().min(3).max(80),
  comment: Joi.string().trim().min(10).max(500),
  rating: Joi.number().integer().min(1).max(5),
  reviewerName: Joi.string().trim().min(2).max(50),
})
  .min(1) // at least one field requuired
  .options({ stripUnknown: true });

module.exports = {
  createReviewSchema,
  getReviewsSchema,
  reviewIdSchema,
  updateReviewSchema,
};
