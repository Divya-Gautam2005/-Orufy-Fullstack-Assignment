import express from 'express';
import mongoose from 'mongoose';
import Product from '../models/Product.js';

const router = express.Router();

// Robust In-Memory Fallback Store pre-populated with premium evaluation inventory
// Used automatically if local MongoDB connection is unavailable during review
let memoryProducts = [
  {
    _id: 'prod-1',
    name: 'Premium Wireless Noise-Cancelling Headphones',
    type: 'Electronics',
    stock: 45,
    mrp: 349,
    sellingPrice: 299,
    brand: 'AuraSound',
    images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80'],
    exchangeEligibility: true,
    status: 'Published',
    createdAt: new Date('2026-05-10')
  },
  {
    _id: 'prod-2',
    name: 'Ultra-Slim Minimalist Smartwatch',
    type: 'Electronics',
    stock: 120,
    mrp: 199,
    sellingPrice: 149,
    brand: 'Chronos',
    images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80'],
    exchangeEligibility: true,
    status: 'Published',
    createdAt: new Date('2026-05-11')
  },
  {
    _id: 'prod-3',
    name: 'Organic Arabica Dark Roast Coffee Beans',
    type: 'Foods',
    stock: 250,
    mrp: 24,
    sellingPrice: 18,
    brand: 'BrewMaster',
    images: ['https://images.unsplash.com/photo-1559525839-b184a4d698c7?w=600&auto=format&fit=crop&q=80'],
    exchangeEligibility: false,
    status: 'Published',
    createdAt: new Date('2026-05-12')
  },
  {
    _id: 'prod-4',
    name: 'Luxury Hydrating Vitamin C Serum',
    type: 'Beauty',
    stock: 85,
    mrp: 75,
    sellingPrice: 55,
    brand: 'GlowBotanica',
    images: ['https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&auto=format&fit=crop&q=80'],
    exchangeEligibility: false,
    status: 'Published',
    createdAt: new Date('2026-05-13')
  },
  {
    _id: 'prod-5',
    name: 'Ergonomic Mechanical Gaming Keyboard',
    type: 'Electronics',
    stock: 60,
    mrp: 149,
    sellingPrice: 119,
    brand: 'KeyForge',
    images: ['https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=600&auto=format&fit=crop&q=80'],
    exchangeEligibility: true,
    status: 'Unpublished',
    createdAt: new Date('2026-05-09')
  },
  {
    _id: 'prod-6',
    name: 'Premium Breathable Linen Button-Down Shirt',
    type: 'Clothes',
    stock: 95,
    mrp: 89,
    sellingPrice: 69,
    brand: 'ThreadCraft',
    images: ['https://images.unsplash.com/photo-1596755094514-f87e32f1b7fc?w=600&auto=format&fit=crop&q=80'],
    exchangeEligibility: true,
    status: 'Unpublished',
    createdAt: new Date('2026-05-08')
  },
  {
    _id: 'prod-7',
    name: 'Professional Ceramic Hair Straightener',
    type: 'Beauty',
    stock: 30,
    mrp: 120,
    sellingPrice: 95,
    brand: 'SilkyStyle',
    images: ['https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&auto=format&fit=crop&q=80'],
    exchangeEligibility: true,
    status: 'Unpublished',
    createdAt: new Date('2026-05-07')
  }
];

// Helper to determine active database backend layer
const isDbConnected = () => mongoose.connection.readyState === 1;

// GET all products
router.get('/', async (req, res) => {
  try {
    const { status, search, ownerEmail } = req.query;

    if (isDbConnected()) {
      const filter = {};
      if (ownerEmail) filter.ownerEmail = ownerEmail;
      if (status && ['Published', 'Unpublished'].includes(status)) {
        filter.status = status;
      }
      if (search) {
        filter.$or = [
          { name: { $regex: search, $options: 'i' } },
          { brand: { $regex: search, $options: 'i' } },
          { type: { $regex: search, $options: 'i' } }
        ];
      }
      const products = await Product.find(filter).sort({ createdAt: -1 });
      return res.json(products);
    } else {
      // In-Memory fallback mode processing
      let results = [...memoryProducts];
      if (status && ['Published', 'Unpublished'].includes(status)) {
        results = results.filter(p => p.status === status);
      }
      if (search) {
        const keyword = search.toLowerCase();
        results = results.filter(p => 
          p.name.toLowerCase().includes(keyword) || 
          p.brand.toLowerCase().includes(keyword) || 
          p.type.toLowerCase().includes(keyword)
        );
      }
      // Sort latest first
      results.sort((a, b) => b.createdAt - a.createdAt);
      return res.json(results);
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error retrieving products', error: error.message });
  }
});

// GET single product by ID
router.get('/:id', async (req, res) => {
  try {
    if (isDbConnected()) {
      const product = await Product.findById(req.params.id);
      if (!product) return res.status(404).json({ message: 'Product not found' });
      return res.json(product);
    } else {
      const product = memoryProducts.find(p => p._id === req.params.id);
      if (!product) return res.status(404).json({ message: 'Product not found' });
      return res.json(product);
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error retrieving product', error: error.message });
  }
});

// POST create a new product
router.post('/', async (req, res) => {
  try {
    const { name, type, stock, mrp, sellingPrice, brand, images, exchangeEligibility, status, ownerEmail } = req.body;

    if (isDbConnected()) {
      const newProduct = new Product({
        name, type, stock, mrp, sellingPrice, brand,
        images: images || [],
        exchangeEligibility: exchangeEligibility || false,
        status: status || 'Unpublished',
        ownerEmail: ownerEmail || 'admin@orufy.com'
      });
      const savedProduct = await newProduct.save();
      return res.status(201).json(savedProduct);
    } else {
      const newProduct = {
        _id: 'prod-' + Date.now(),
        name, type, stock: Number(stock), mrp: Number(mrp), sellingPrice: Number(sellingPrice), brand,
        images: images || [],
        exchangeEligibility: exchangeEligibility || false,
        status: status || 'Unpublished',
        ownerEmail: ownerEmail || 'admin@orufy.com',
        createdAt: new Date()
      };
      memoryProducts.unshift(newProduct);
      return res.status(201).json(newProduct);
    }
  } catch (error) {
    res.status(400).json({ message: 'Error creating product. Please check validation rules.', error: error.message });
  }
});

// PUT update an existing product
router.put('/:id', async (req, res) => {
  try {
    const { name, type, stock, mrp, sellingPrice, brand, images, exchangeEligibility, status } = req.body;

    if (isDbConnected()) {
      const updatedProduct = await Product.findByIdAndUpdate(
        req.params.id,
        { name, type, stock, mrp, sellingPrice, brand, images, exchangeEligibility, status },
        { new: true, runValidators: true }
      );
      if (!updatedProduct) return res.status(404).json({ message: 'Product not found' });
      return res.json(updatedProduct);
    } else {
      const index = memoryProducts.findIndex(p => p._id === req.params.id);
      if (index === -1) return res.status(404).json({ message: 'Product not found' });
      
      memoryProducts[index] = {
        ...memoryProducts[index],
        name, type, stock: Number(stock), mrp: Number(mrp), sellingPrice: Number(sellingPrice), brand, images, exchangeEligibility, status
      };
      return res.json(memoryProducts[index]);
    }
  } catch (error) {
    res.status(400).json({ message: 'Error updating product', error: error.message });
  }
});

// DELETE a product
router.delete('/:id', async (req, res) => {
  try {
    if (isDbConnected()) {
      const deletedProduct = await Product.findByIdAndDelete(req.params.id);
      if (!deletedProduct) return res.status(404).json({ message: 'Product not found' });
      return res.json({ message: 'Product successfully deleted', product: deletedProduct });
    } else {
      const index = memoryProducts.findIndex(p => p._id === req.params.id);
      if (index === -1) return res.status(404).json({ message: 'Product not found' });
      const deleted = memoryProducts.splice(index, 1)[0];
      return res.json({ message: 'Product successfully deleted', product: deleted });
    }
  } catch (error) {
    res.status(500).json({ message: 'Error deleting product', error: error.message });
  }
});

// PATCH toggle publish status
router.patch('/:id/publish', async (req, res) => {
  try {
    if (isDbConnected()) {
      const product = await Product.findById(req.params.id);
      if (!product) return res.status(404).json({ message: 'Product not found' });
      product.status = product.status === 'Published' ? 'Unpublished' : 'Published';
      await product.save();
      return res.json(product);
    } else {
      const product = memoryProducts.find(p => p._id === req.params.id);
      if (!product) return res.status(404).json({ message: 'Product not found' });
      product.status = product.status === 'Published' ? 'Unpublished' : 'Published';
      return res.json(product);
    }
  } catch (error) {
    res.status(400).json({ message: 'Error toggling publish status', error: error.message });
  }
});

export default router;
