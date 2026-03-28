import Product from "../models/productModel.js";
import cloudinary from "../config/cloudinary.js";
import Category from "../models/categoryModel.js";


export const createProduct = async (req, res) => {
  try {
    const { name, price, quantity, category, description ,images} = req.body;

    /* let images = [];

    if (req.files) {
      for (let file of req.files) {
        const result = await cloudinary.uploader.upload(file.path);

        images.push({
          url: result.secure_url,
          public_id: result.public_id
        });
      }
    } */

    const product = await Product.create({
      name,
      price,
      quantity,
      category,
      description,
      images
    });

    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET ALL PRODUCTS
export const getProducts = async (req, res) => {
  try {
    const products = await Product.find().populate("category");
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getProdyByCat=async(req,res)=>{
  const {name}=req.params;
  try{
    if(!name){ 
      return res.status(400).json({success:false,message:"Name is undefined"});
    }
    const catname=await Category.findOne({name});
    if(!catname){
      return res.status(404).json({success:false,message:"Category is not found"});
    }
    const getProds=await Product.find({category:catname._id,}).populate("category","name");
    if(!getProds){
      return res.status(404).json({success:false,message:"No items is not found "});
    }
    return res.status(200).json({success:true,message:"Products of a category ",getProds})
  }catch(err){
   return res.status(500).json({ message: err.message });
  }
}

export const getProductById=async(req,res)=>{
  const {id}=req.params;
  try{
    const product=await Product.findById({_id:id});
    if(!product){
      return res.status(404).json({success:false,message:"No product found"})
    }
    //console.log(product);
    return res.status(200).json({success:true,message:"Product is found",product})
  }catch(err){
    return res.status(500).json({success:false,message:err.message})
  }
}