const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },

  price: {
    type: Number,
    required: true, 
  },

  esewaRate: {
    type: Number,
    default: 0.05, 
  },

  platformRate: {
    type: Number,
    default: 0.02, 
  },
}, { timestamps: true });

module.exports = mongoose.model("Product", productSchema);