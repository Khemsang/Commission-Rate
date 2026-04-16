const Product = require("../model/productSchema");



const createProduct = async (req, res) => {
  try {
    const { name, price } = req.body;

    const vendorPrice = price; 

       const esewaRate = 0.05;
    const platformRate = 0.02;

 const esewaFee = vendorPrice * esewaRate;
    const platformFee = vendorPrice * platformRate;

    const finalPrice = vendorPrice + esewaFee + platformFee;

    const product = await Product.create({
       name,
      price: vendorPrice,
      esewaRate,
      platformRate,
      finalPrice,

    });

    res.status(201).json({
      message: "Product created successfully",
      name,
      price: vendorPrice,
      esewaRate,
      platformRate,
      finalPrice,
      product,
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};



const getProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    const vendorPrice = product.price;

    const esewaFee = vendorPrice * product.esewaRate;
    const platformFee = vendorPrice * product.platformRate;

    const finalPrice = vendorPrice + esewaFee + platformFee;

    res.json({
      product,
      pricing: {
        vendorPrice,
        esewaFee,
        platformFee,
        finalPrice,
      },
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {createProduct, getProduct}