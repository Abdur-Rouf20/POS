const db = require("../config/db");

// Generate batch number
function generateBatchNumber(callback) {
  const today = new Date();
  const dateStr = today.toISOString().slice(0, 10).replace(/-/g, "");

  const query = `
    SELECT COUNT(*) as count FROM inventory
    WHERE batch LIKE ?
  `;

  db.get(query, [`BATCH-${dateStr}-%`], (err, row) => {
    if (err) return callback(err);

    const count = row.count + 1;
    const batch = `BATCH-${dateStr}-${String(count).padStart(3, "0")}`;

    callback(null, batch);
  });
}

const Inventory = {
  add: (data, callback) => {
    const { product_id, quantity, price } = data;

    generateBatchNumber((err, batch) => {
      if (err) return callback(err);

      const query = `
        INSERT INTO inventory (product_id, batch, quantity, price)
        VALUES (?, ?, ?, ?)
      `;

      db.run(query, [product_id, batch, quantity, price], function (err) {
        if (err) return callback(err);

        callback(null, {
          id: this.lastID,
          batch
        });
      });
    });
  },

  getAll: (callback) => {
    const query = `
      SELECT 
        inventory.id,
        products.name,
        products.unit,
        inventory.batch,
        inventory.quantity,
        inventory.price,
        (inventory.quantity * inventory.price) AS total
      FROM inventory
      JOIN products ON products.id = inventory.product_id
      ORDER BY inventory.id DESC
    `;

    db.all(query, [], callback);
  }
};

module.exports = Inventory;
