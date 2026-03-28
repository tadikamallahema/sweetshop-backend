import express from "express";
import { createCategory, getCategories } from "../controllers/categoryController.js";
//import { protect, adminOnly } from "../middleware/authMiddleware.js";
//import { upload } from "../config/multer.js";

const categoryrouter = express.Router();

// create category (admin)
categoryrouter.post("/addc",/*  protect, adminOnly,  upload.single("image"),*/ createCategory);

// get all categories
categoryrouter.get("/", getCategories);

export default categoryrouter;