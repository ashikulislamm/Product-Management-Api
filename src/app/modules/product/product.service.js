import Product from "./product.model.js";
import Category from "../category/category.model.js";
import { generateProductCode } from "../../utils/productCodeGenerator.js";

export const createProduct = async (data) => {
  const category = await Category.findById(data.category);
  if (!category) throw new Error("Invalid category");

  let productCode;
  let exists = true;

  while (exists) {
    productCode = generateProductCode(data.name + Math.random());
    exists = await Product.findOne({ productCode });
  }

  return await Product.create({ ...data, productCode });
};

export const getProducts = async (query) => {
  const filter = {};

  if (query.category) filter.category = query.category;

  if (query.search) {
    filter.name = { $regex: query.search, $options: "i" };
  }

  const products = await Product.find(filter).populate("category");

  return products.map((p) => {
    const finalPrice = p.price - (p.price * p.discount) / 100;

    return {
      ...p.toObject(),
      finalPrice,
    };
  });
};

export const updateProduct = async (id, data) => {
  return await Product.findByIdAndUpdate(
    id,
    {
      ...(data.status && { status: data.status }),
      ...(data.description && { description: data.description }),
      ...(data.discount !== undefined && { discount: data.discount }),
    },
    { new: true },
  );
};
