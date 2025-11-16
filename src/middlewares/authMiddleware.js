const jwt = require("jsonwebtoken");
const AppError = require("../utils/appError");
const config = require("../config");
const User = require("../models/user.model");

exports.authMiddleware = async (req, res, next) => {
  try {
    const authentication = req.header("Authorization");

    if (!authentication || !authentication.startsWith("Bearer"))
      return next(new AppError(401, "No token available"));

    const token = authentication.split(" ")[1];

    const decoded = jwt.verify(token, config.jwt);

    const user = await User.findById(decoded.id).select("-password");

    if (!user)
      return next(
        new AppError(401, "You are not authenticated to perform action")
      );

    req.user = user;

    next();
  } catch (error) {
    next(new AppError(401, "Invalid Token"));
  }
};
