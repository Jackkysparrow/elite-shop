const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  title:{ type:String, required:true },
  category:String,
  brand:String,
  price:{ type:Number, required:true },
  stock:{ type:Number, default:0 },
  discount:{ type:Number, default:0 },
  image:String,
  sku:{ type:String, required:true, unique:true },
  description:String,
  status:{ type:String, default:"pending" },
  addedBy:{ type:String },        // retailer email
  createdAt:{ type:Date, default:Date.now }
});

module.exports = mongoose.model("Product", productSchema);