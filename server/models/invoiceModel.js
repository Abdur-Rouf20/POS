const db = require("../config/db");

function generateInvoiceNumber(callback) {
  const today = new Date().toISOString().slice(0,10).replace(/-/g,"");

  db.get(`SELECT COUNT(*) as count FROM invoices WHERE invoice_no LIKE ?`,
  [`INV-${today}-%`],
  (err,row)=>{
    const num = row.count + 1;
    const inv = `INV-${today}-${String(num).padStart(3,"0")}`;
    callback(null, inv);
  });
}
exports.getAll = (callback) => {
  db.all("SELECT * FROM invoices ORDER BY id DESC", [], callback);
};

exports.getById = (id, callback) => {
  db.all(
    `SELECT ii.*, p.name 
     FROM invoice_items ii
     JOIN products p ON p.id = ii.product_id
     WHERE ii.invoice_id = ?`,
    [id],
    callback
  );
};
exports.create = (data, callback) => {
  const { items, total, discount, paid } = data;
  const due = total - discount - paid;

  generateInvoiceNumber((err, invoice_no) => {

    db.run(
      `INSERT INTO invoices (invoice_no,total,discount,paid,due) VALUES (?,?,?,?,?)`,
      [invoice_no,total,discount,paid,due],
      function(err) {

        const invoice_id = this.lastID;

        items.forEach(item => {
          db.run(
            `INSERT INTO invoice_items (invoice_id,product_id,batch,quantity,price,total)
             VALUES (?,?,?,?,?,?)`,
            [invoice_id,item.id,"N/A",item.qty,item.price,item.total]
          );

          db.run(
            `UPDATE inventory SET quantity = quantity - ? WHERE product_id = ?`,
            [item.qty,item.id]
          );
        });

        callback(null, { invoice_no });
      }
    );
  });
};
