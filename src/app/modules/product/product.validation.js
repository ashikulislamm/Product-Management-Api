import mongoose from "mongoose";

const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

export const validateCreateProduct = (req, res, next) => {
  const {
    name,
    description,
    price,
    discount,
    image,
    status,
    category
  } = req.body;

  // Required fields
  if (!name || typeof name !== "string") {
    return res.status(400).json({ message: "Name is required and must be a string" });
  }

  if (!description || typeof description !== "string") {
    return res.status(400).json({ message: "Description is required" });
  }

  if (price === undefined || typeof price !== "number" || price < 0) {
    return res.status(400).json({ message: "Price must be a positive number" });
  }

  // Optional validations
  if (discount !== undefined) {
    if (typeof discount !== "number" || discount < 0 || discount > 100) {
      return res.status(400).json({ message: "Discount must be between 0 and 100" });
    }
  }

  if (status && !["In Stock", "Stock Out"].includes(status)) {
    return res.status(400).json({ message: "Invalid status value" });
  }

  if (image && typeof image !== "string") {
    return res.status(400).json({ message: "Image must be a string URL" });
  }

  if (!category || !isValidObjectId(category)) {
    return res.status(400).json({ message: "Valid category ID is required" });
  }

  next();
};

export const validateUpdateProduct = (req, res, next) => {
  const { description, discount, status } = req.body;

  if (description !== undefined && typeof description !== "string") {
    return res.status(400).json({ message: "Description must be a string" });
  }

  if (discount !== undefined) {
    if (typeof discount !== "number" || discount < 0 || discount > 100) {
      return res.status(400).json({ message: "Discount must be between 0 and 100" });
    }
  }

  if (status !== undefined && !["In Stock", "Stock Out"].includes(status)) {
    return res.status(400).json({ message: "Invalid status value" });
  }

  next();
};