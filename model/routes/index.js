const express = require('express');
const router = express.Router();
const Product = require('../model/Product');

// Home page
router.get('/', async (req, res) => {
  const products = await Product.find();
  res.render('home', { products });
});

// Product detail
router.get('/product/:id', async (req, res) => {
  const product = await Product.findById(req.params.id);
  res.render('product', { product });
});

module.exports = router;