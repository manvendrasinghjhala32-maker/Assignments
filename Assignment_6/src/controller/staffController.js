const staffService = require("../service/staffService");

const register = async (req, res, next) => {
  try {
    const staff = await staffService.registerStaff(req.body);
    res.status(201).json({
      success: true,
      message: "Staff registered successfully",
      staff: { 
        id: staff._id, 
        name: staff.name, 
        email: staff.email, 
        department: staff.department 
    }
    });
  } catch (err) {
    if (err.message.includes("exists")) {
      return res.status(409).json({ success: false, message: err.message });
    }
    next(err);
  }
};

const login = async (req, res, next) => {
  try {
    const { staff, token } = await staffService.loginStaff(req.body.email, req.body.password);
    res.cookie("token", token, { httpOnly: true });
    res.status(200).json({
      success: true,
      message: "Login successful",
      staff: { 
        id: staff._id, 
        name: staff.name, 
        email: staff.email, 
        department: staff.department 
    }
    });
  } catch (err) {
    res.status(401).json({ success: false, message: "Invalid email or password" });
  }
};

const me = async (req, res) => {
  res.json({
    success: true,
    staff: { 
        id: req.user._id, 
        name: req.user.name, 
        email: req.user.email, 
        department: req.user.department 
    }
  });
};

const logout = (req, res) => {
  res.clearCookie("token", { httpOnly: true });
  res.json({ success: true, message: "Logged out" });
};

module.exports = {
    register,
    login,
    me,
    logout,
};