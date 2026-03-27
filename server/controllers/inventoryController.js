const Inventory = require("../models/inventoryModel");

exports.addInventory = (req, res) => {
  const { product_id, quantity, price } = req.body;

  if (!product_id || !quantity || !price) {
    return res.status(400).json({ error: "All fields required" });
  }

  Inventory.add({ product_id, quantity, price }, (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json({
      message: "Inventory added",
      batch: result.batch
    });
  });
};

exports.getInventory = (req, res) => {
  Inventory.getAll((err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json(rows);
  });
};
