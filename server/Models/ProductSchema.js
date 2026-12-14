const mongoose = require("mongoose");
const productSchema = new mongoose.Schema({

   name: {
  type: String,
  required: true,
},
    slug: { type: String, unique: true },
    description: { type: String },
    price: {
  type: Number,
  required: true,
},
    discountPrice: { type: Number },
   stock: {
  type: Number,
  default: 0,
}, 
    category: {
  type: String,
  required: true,
},
    images: {
  type: String,
  required: true,
},
   isActive: {
  type: Boolean,
  default: true,
}
    

}, {
    timestamps: true
})

module.exports = mongoose.model("Product", productSchema)