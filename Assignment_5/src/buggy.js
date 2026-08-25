const express = require("express");
const { errorHandler, notFoundMiddleware } = require("./middlewares/errorHandler");
const reviewRouter = require("./routes/review.route");
const ReviewModel = require("./model/reviewModel");

const app = express();
app.use(express.json());

app.use("/reviews", reviewRouter);

app.use(notFoundMiddleware);

app.use(errorHandler);

const getReview = async (req, res, next) => {
  try {
    const review = await ReviewModel.findById(req.params.id);
    if (!review) {
      return res.status(404).json({ success: false, message: "Review not found" });
    }
    res.json(review);
  } 
  catch (err) {
    next(err);
  }
};
