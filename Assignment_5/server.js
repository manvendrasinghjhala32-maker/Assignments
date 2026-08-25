require("dotenv").config();
const express = require("express");
const { errorHandler, notFoundMiddleware } = require("./src/middlewares/errorHandler");

const app = express();
app.use(express.json());

// Example test route
app.get("/test", (req, res) => {
  res.json({ success: true, message: "Server is alive" });
});

// Not found + error handler
app.use(notFoundMiddleware);
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
