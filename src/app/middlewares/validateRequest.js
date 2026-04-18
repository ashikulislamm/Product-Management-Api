export const validateUpdateProduct = (req, res, next) => {
  const { discount, status, description } = req.body;

  if (discount !== undefined) {
    if (typeof discount !== "number" || discount < 0 || discount > 100) {
      return res.status(400).json({ message: "Discount must be between 0 and 100" });
    }
  }

  if (status && !["In Stock", "Stock Out"].includes(status)) {
    return res.status(400).json({ message: "Invalid status" });
  }

  if (description && typeof description !== "string") {
    return res.status(400).json({ message: "Description must be a string" });
  }

  next();
};