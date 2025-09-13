const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
name: {
    type: String,
    required: true,
    trim: true,
  },
  pricePerKg: {
    type: Number,
    required: true
  },
  // Placeholder key for the Supplier.
  supplierId: {
    type: String,
    required: true
  },
  // Placeholder key for a Category.
  categoryId: {
    type: String,
    required: true
  },
});

const Product = mongoose.model('Product', productSchema)

module.exports = Product