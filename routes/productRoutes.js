import express from "express";
import { createProduct, getProductById, getProducts, getProdyByCat } from "../controllers/productController.js";
//import { protect, adminOnly } from "../AuthMiddleware.js";
import { upload } from "../config/multer.js";

const router = express.Router();

router.post("/addprod",/* protect,adminOnly upload.array("images"),*/createProduct);

router.get("/", getProducts);
router.get("/product/:id", getProductById);
router.get("/product-by-category/:name",getProdyByCat);
export default router;