const express = require('express');
const Product = require('../models/Product');
const User = require('../models/User');

const router = express.Router();

// Get all marketplace products
router.get('/', async (req, res) => {
  try {
    const { category, isGMO, isOrganic, search } = req.query;
    let filter = {};
    if (category) filter.category = category;
    if (isGMO !== undefined) filter.isGMO = isGMO === 'true';
    if (isOrganic !== undefined) filter.isOrganic = isOrganic === 'true';
    if (search) filter.name = { $regex: search, $options: 'i' };

    const products = await Product.find(filter)
      .populate('seller', 'name brand')
      .sort({ createdAt: -1 });
    const clean = products.map(p => { const o = p.toObject(); if (o.image && o.image.length > 600000) o.image = ''; return o; });
      res.json(clean); } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add product (seller/brand)
router.post('/', async (req, res) => {
  try {
    const verificationCode = 'KISMET-' + Date.now().toString(36).toUpperCase();
    const product = await Product.create({ ...req.body, verificationCode });
    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Scan and verify + allergy alert
router.get('/scan/:code', async (req, res) => {
  try {
    const product = await Product.findOne({ verificationCode: req.params.code })
      .populate('seller', 'name brand');
    if (!product) return res.status(404).json({ message: 'Product not verified. Fake or not registered.' });

    let allergyAlert = null;
    if (req.query.userId) {
      const user = await User.findById(req.query.userId);
      if (user && user.allergies.length) {
        const danger = product.allergens.filter(a =>
          user.allergies.map(x => x.toLowerCase()).includes(a.toLowerCase())
        );
        if (danger.length) allergyAlert = `Allergy Alert: Contains ${danger.join(', ')}`;
      }
    }

    res.json({
      verified: true,
      product,
      isGMO: product.isGMO,
      isOrganic: product.isOrganic,
      isBrandVerified: product.isBrandVerified,
      allergyAlert
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
