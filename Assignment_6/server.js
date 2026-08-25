require("dotenv").config();
const express = require("express");
const cookieParser = require("cookie-parser");
const connectDB = require("./src/config/db");
const staffRoutes = require("./src/route/staff.route");

const app = express();

app.use(express.json());
app.use(cookieParser());

connectDB();

app.use("/staff", staffRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
