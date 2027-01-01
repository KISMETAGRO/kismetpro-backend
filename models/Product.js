const mongoose = require('mongoose');
const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  seller: { type: String, required: true },
  description: String,
  price: { type: Number, required: true },
  image: String,
  location: String,
  category: { type: String, default: 'crop' },
  stock: { type: Number, default: 0 },
  unit:String,verificationCode:String,
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Product', productSchema);
