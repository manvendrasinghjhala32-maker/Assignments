const jwt = require("jsonwebtoken");
const Staff = require("../model/staffModel");

const JWT_SECRET = process.env.JWT_SECRET || "fallbackSecret";

module.exports = async (req, res, next) => {
  const token = req.cookies.token;
  if (!token) 
        return res.status(401).json({
            success: false, 
            message: "Unauthorized" 
        });

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const staff = await Staff.findById(decoded.id);
    if (!staff)
        return res.status(401).json({ 
            success: false, 
            message: "Unauthorized" 
        });

    req.user = staff;
    next();
  } 
  catch (err) {
    return res.status(401).json({ success: false, message: "Unauthorized" });
  }
};
