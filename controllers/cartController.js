import Cart from "../models/cartModel.js";

export const addToCart=async(req,res)=>{
    try{
        const {userId,product}=req.body;
        let cart=await Cart.findOne({userId});
        if (!cart) {
        cart = new Cart({
            userId,
            items: [],
        });
        }
        cart.items.push({
      productId: product._id,
      name: product.name,
      price: product.price,
      quantity: product.selectedQty,
      image: product.images[0]?.url,
    });

    await cart.save();

    res.status(200).json({ success: true, cart });

    }catch(err){
        return res.status(500).json({success:false,message:err.message});
    }
}

export const getCart = async (req, res) => {
  try {
    const { userId } = req.params;

    const cart = await Cart.findOne({ userId });

    res.status(200).json({ success: true, cart });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


export const updateCartItem = async (req, res) => {
  const { userId, productId, quantity } = req.body;

  const cart = await Cart.findOne({ userId });

  const item = cart.items.find(
    (i) => i.productId.toString() === productId
  );

  if (item) {
    item.quantity = quantity;
  }

  await cart.save();

  res.json({ success: true, cart });
};
export const removeCartItem = async (req, res) => {
  const { userId, productId } = req.body;

  const cart = await Cart.findOne({ userId });

  cart.items = cart.items.filter(
    (i) => i.productId.toString() !== productId
  );

  await cart.save();

  res.json({ success: true, cart });
};