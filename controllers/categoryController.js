import Category from "../models/categoryModel.js";
import cloudinary from "../config/cloudinary.js";

// CREATE CATEGORY (admin only)
export const createCategory = async (req, res) => {
  try {
    const { name,image } = req.body;

    /* let image = "";

    if (req.file) {
      const result = await cloudinary.uploader.upload(req.file.path);
      image = result.secure_url;
    } */

    const category = await Category.create({
      name,
      image
    });

    res.status(201).json(category);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET ALL CATEGORIES
export const getCategories = async (req, res) => {
  try {
    const categories = await Category.find();
    res.json(categories);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};