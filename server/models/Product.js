import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Product name is required'],
    trim: true
  },
  type: {
    type: String,
    required: [true, 'Product type is required'],
    enum: ['Foods', 'Electronics', 'Clothes', 'Beauty', 'Others'],
    default: 'Others'
  },
  stock: {
    type: Number,
    required: [true, 'Stock quantity is required'],
    min: [0, 'Stock cannot be negative']
  },
  mrp: {
    type: Number,
    required: [true, 'MRP is required'],
    min: [0, 'MRP cannot be negative']
  },
  sellingPrice: {
    type: Number,
    required: [true, 'Selling price is required'],
    min: [0, 'Selling price cannot be negative']
  },
  brand: {
    type: String,
    required: [true, 'Brand name is required'],
    trim: true
  },
  images: [{
    type: String
  }],
  exchangeEligibility: {
    type: Boolean,
    default: false
  },
  status: {
    type: String,
    enum: ['Published', 'Unpublished'],
    default: 'Unpublished'
  },
  ownerEmail: {
    type: String,
    required: true,
    default: 'admin@orufy.com'
  }
}, {
  timestamps: true
});

export default mongoose.model('Product', productSchema);
