import * as service from "./product.service.js";

export const createProduct = async (req, res, next) => {
  try {
    const data = await service.createProduct(req.body);
    res.status(201).json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

export const getProducts = async (req, res, next) => {
  try {
    const data = await service.getProducts(req.query);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

export const updateProduct = async (req, res, next) => {
  try {
    const data = await service.updateProduct(req.params.id, req.body);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};
