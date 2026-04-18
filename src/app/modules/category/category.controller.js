import * as service from "./category.service.js";

export const createCategory = async (req, res, next) => {
  try {
    const data = await service.createCategory(req.body);
    res.status(201).json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

export const getCategories = async (req, res, next) => {
  try {
    const data = await service.getCategories();
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};
