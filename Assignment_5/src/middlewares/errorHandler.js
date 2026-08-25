const { notFound } = require("../utils/apiError");

const notFoundMiddleware = (req, res, next) => {
  next(notFound("Route not found"));
};

const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || "Internal Server Error";
  let errors = err.errors || [];

  if (err.name === "CastError") {
    statusCode = 400;
    message = `Invalid value for '${err.path}'`;
  }

  if (err.name === "ValidationError") {
    statusCode = 400;
    errors = Object.values(err.errors).map(e => e.message);
    message = "Validation failed";
  }

  if (err.code === 11000) {
    statusCode = 409;
    message = "Duplicate key error";
    errors = [`${Object.keys(err.keyValue)} already exists`];
  }

  // JWT errors
  if (err.name === "JsonWebTokenError") {
    statusCode = 401;
    message = "Invalid token";
  }

  if (err.name === "TokenExpiredError") {
    statusCode = 401;
    message = "Token expired";
  }

  const response = {
    success: false,
    message,
    errors,
  };

  if (process.env.NODE_ENV !== "production") {
    response.stack = err.stack;
  }

  res.status(statusCode).json(response);
};

module.exports = { 
    notFoundMiddleware, 
    errorHandler 
};
