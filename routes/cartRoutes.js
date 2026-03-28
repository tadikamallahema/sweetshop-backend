import express from 'express';
import { addToCart, getCart, removeCartItem, updateCartItem } from '../controllers/cartController.js';


const cartRoutes=express.Router();

cartRoutes.post('/addtocart',addToCart);
cartRoutes.get("/get/:userId",getCart);

cartRoutes.put("/update", updateCartItem);
cartRoutes.delete("/remove", removeCartItem);
export default cartRoutes;