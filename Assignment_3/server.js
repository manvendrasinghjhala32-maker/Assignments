require("dotenv").config();
const express = require("express");
const connectDB = require("./src/config/db");
const reviewRoutes = require("./src/routes/review.route");

const app = express();
app.use(express.json());

connectDB();

app.use("/reviews", reviewRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
