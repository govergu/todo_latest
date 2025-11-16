const AppError = require("../utils/appError");

const validate = (schema) => (req, res, next) => {
  const { error, value } = schema.validate(req.body);

  if (error) next(new AppError(400, "Bad request", error.details[0].message));

  req.body = value;

  next();
};

module.exports = validate;
