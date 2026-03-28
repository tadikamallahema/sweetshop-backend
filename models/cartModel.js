import mongoose from "mongoose";

const cartSchema=new mongoose.Schema({
 userId: {
    type: String, // later from auth
    required: true,
  },
  items: [
    {
      productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
      name: String,
      price: Number,
      quantity: String, // "250g"
      image: String,
    },
  ],
});

export default mongoose.model("Cart",cartSchema);