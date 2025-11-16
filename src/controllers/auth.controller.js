const User = require("../models/user.model");
const bcrypt = require("bcryptjs");
const { generateToken } = require("../utils/generateToken");
const AppError = require("../utils/appError");

exports.registerUser = async (req, res, next) => {
  const { username, email, password } = req.body;

  try {
    const hashPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      username,
      email,
      password: hashPassword,
    });

    const token = generateToken(newUser._id, newUser.role);

    res.status(200).json(token);
  } catch (error) {
    next(new AppError(500, "Database Error", "Unable create new User", error));
  }
};

exports.loginUser = async (req, res, next) => {
  const { username, password } = req.body;

  try {
    const user = await User.findOne({ username });
    if (!user)
      return next(new AppError(404, "Not found", "Invalid Credentials"));

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return next(new AppError(404, "Not found", "Invalid Credentials"));
    const token = generateToken(user._id, user.role);

    res.status(200).json(token);
  } catch (error) {
    next(new AppError(500, "Database Error", "Unable log in", error));
  }
};
