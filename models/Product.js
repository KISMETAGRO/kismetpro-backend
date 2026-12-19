const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  seller: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  description: { type: String },
  category: {
    type: String,
    enum: ['crop', 'livestock', 'fertilizer', 'organic', 'processed', 'seed', 'other'],
    required: true
  },
  price: { type: Number, required: true },
  unit: { type: String, default: 'kg' },
  quantity: { type: Number, default: 0 },
  image: { type: String },
  location: { type: String },
  isGMO: { type: Boolean, default: false },
  isOrganic: { type: Boolean, default: false },
  allergens: [{ type: String }],
  ingredients: [{ type: String }],
  brandName: { type: String },
  isBrandVerified: { type: Boolean, default: false },
  verificationCode: { type: String, unique: true },
  isVerified: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
