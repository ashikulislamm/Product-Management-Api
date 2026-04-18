import express from "express";
import {
  createProduct,
  getProducts,
  updateProduct
} from "./product.controller.js";

import {
  validateCreateProduct,
  validateUpdateProduct
} from "./product.validation.js";

const router = express.Router();

router.post("/", validateCreateProduct, createProduct);
router.get("/", getProducts);
router.patch("/:id", validateUpdateProduct, updateProduct);

export default router;