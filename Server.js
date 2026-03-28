import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import userrouter from './routes/userRoutes.js';
import router from './routes/productRoutes.js';
import categoryrouter from './routes/categoryRoutes.js';
import cartRoutes from './routes/cartRoutes.js';

const app=express();
app.use(express.json());
const PORT=7009;
app.use(cors());

mongoose.connect("mongodb://localhost:27017/swt").then(()=>{
    console.log("Connected to DB Successfully");
}).catch((err=>{
    console.log(err.message);
}))

app.use("/api/user",userrouter);
app.use("/api/admin",router);
app.use("/api/category",categoryrouter);
app.use("/api/cart",cartRoutes);

app.listen(PORT,()=>{
    console.log(`Server is running at port ${PORT}`);
})