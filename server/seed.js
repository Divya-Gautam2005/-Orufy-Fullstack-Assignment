import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/Product.js';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/orufy';

const sampleProducts = [
  {
    name: 'Premium Wireless Noise-Cancelling Headphones',
    type: 'Electronics',
    stock: 45,
    mrp: 349,
    sellingPrice: 299,
    brand: 'AuraSound',
    images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80'],
    exchangeEligibility: true,
    status: 'Published'
  },
  {
    name: 'Ultra-Slim Minimalist Smartwatch',
    type: 'Electronics',
    stock: 120,
    mrp: 199,
    sellingPrice: 149,
    brand: 'Chronos',
    images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80'],
    exchangeEligibility: true,
    status: 'Published'
  },
  {
    name: 'Organic Arabica Dark Roast Coffee Beans',
    type: 'Foods',
    stock: 250,
    mrp: 24,
    sellingPrice: 18,
    brand: 'BrewMaster',
    images: ['https://images.unsplash.com/photo-1559525839-b184a4d698c7?w=600&auto=format&fit=crop&q=80'],
    exchangeEligibility: false,
    status: 'Published'
  },
  {
    name: 'Luxury Hydrating Vitamin C Serum',
    type: 'Beauty',
    stock: 85,
    mrp: 75,
    sellingPrice: 55,
    brand: 'GlowBotanica',
    images: ['https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&auto=format&fit=crop&q=80'],
    exchangeEligibility: false,
    status: 'Published'
  },
  {
    name: 'Ergonomic Mechanical Gaming Keyboard',
    type: 'Electronics',
    stock: 60,
    mrp: 149,
    sellingPrice: 119,
    brand: 'KeyForge',
    images: ['https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=600&auto=format&fit=crop&q=80'],
    exchangeEligibility: true,
    status: 'Unpublished'
  },
  {
    name: 'Premium Breathable Linen Button-Down Shirt',
    type: 'Clothes',
    stock: 95,
    mrp: 89,
    sellingPrice: 69,
    brand: 'ThreadCraft',
    images: ['https://images.unsplash.com/photo-1596755094514-f87e32f1b7fc?w=600&auto=format&fit=crop&q=80'],
    exchangeEligibility: true,
    status: 'Unpublished'
  },
  {
    name: 'Professional Ceramic Hair Straightener',
    type: 'Beauty',
    stock: 30,
    mrp: 120,
    sellingPrice: 95,
    brand: 'SilkyStyle',
    images: ['https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&auto=format&fit=crop&q=80'],
    exchangeEligibility: true,
    status: 'Unpublished'
  }
];

async function seedDatabase() {
  try {
    console.log('Connecting to MongoDB at:', MONGODB_URI);
    await mongoose.connect(MONGODB_URI);
    console.log('Connected successfully.');

    console.log('Clearing existing product inventory...');
    await Product.deleteMany({});

    console.log('Inserting premium sample products...');
    const inserted = await Product.insertMany(sampleProducts);
    console.log(`Successfully seeded ${inserted.length} products into the database.`);

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
