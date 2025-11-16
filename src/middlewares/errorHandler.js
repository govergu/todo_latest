const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.isOperational ? err.message : "Internal Server Error";

  res.status(statusCode).json({
    success: false,
    error: {
      name: err.name,
      message,
      details: err.details,
      // stack:
    },
  });
};

module.exports = errorHandler;
