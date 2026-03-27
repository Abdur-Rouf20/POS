const Product = require("../models/productModel");

exports.getProducts = (req, res) => {
  Product.getAll((err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
};

exports.createProduct = (req, res) => {
  const { name, unit, price } = req.body;

  if (!name || !unit || !price) {
    return res.status(400).json({ error: "All fields are required" });
  }

  Product.create({ name, unit, price }, function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json({
      message: "Product created successfully",
      id: this.lastID
    });
  });
};
