const Staff = require("../model/staffModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "fallbackSecret";

exports.registerStaff = async (data) => {
  const existing = await Staff.findOne({ email: data.email });
  if (existing) 
    throw new Error("Email already exists");
  const staff = new Staff(data);
  await staff.save();
  return staff;
};

exports.loginStaff = async (email, password) => {
  const staff = await Staff.findOne({ email });
  if (!staff) 
    throw new Error("Invalid email or password");

  const match = await bcrypt.compare(password, staff.password);
  if (!match) 
    throw new Error("Invalid email or password");

  const token = jwt.sign(
    { id: staff._id, 
        department: staff.department 
    },
    JWT_SECRET,
    { expiresIn: "1h" }
  );

  return { staff, token };
};
