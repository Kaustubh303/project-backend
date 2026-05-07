const errorHandler = (err, req, res, next) => {
  console.error("[ERROR]", err);
  if (err.name === "SequelizeValidationError") {
    return res.status(400).json({
      error: "Validation failed",
      details: err.errors.map((e) => ({ field: e.path, message: e.message })),
    });
  }
  if (err.name === "SequelizeUniqueConstraintError") {
    return res.status(409).json({ error: "Duplicate entry", details: err.errors });
  }
  res.status(err.status || 500).json({ error: err.message || "Internal Server Error" });
};

module.exports = errorHandler;
