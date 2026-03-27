const db = require("../config/db");

const Product = {
  getAll: (callback) => {
    db.all("SELECT * FROM products ORDER BY id DESC", [], callback);
  },

  create: (data, callback) => {
    const { name, unit, price } = data;
    const query = `
      INSERT INTO products (name, unit, price)
      VALUES (?, ?, ?)
    `;
    db.run(query, [name, unit, price], callback);
  }
};

module.exports = Product;
