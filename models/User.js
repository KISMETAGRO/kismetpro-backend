const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String },
  password: { type: String, required: true },
  role: {
    type: String,
    enum: ['buyer', 'farmer', 'seller', 'brand', 'transporter', 'admin'],
    default: 'buyer'
  },
  allergies: [{ type: String }],
  subscription: {
    plan: { type: String, enum: ['free', 'premium', 'seller'], default: 'free' },
    isActive: { type: Boolean, default: false },
    expiresAt: { type: Date }
  },
  brand: {
    businessName: { type: String },
    cacNumber: { type: String },
    logo: { type: String },
    isVerified: { type: Boolean, default: false }
  }
}, { timestamps: true });

userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

userSchema.methods.matchPassword = function(password) {
  return bcrypt.compare(password, this.password);
};

module.exports = mongoose.model('User', userSchema);
