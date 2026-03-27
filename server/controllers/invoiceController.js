const Invoice = require("../models/invoiceModel");
exports.getInvoices = (req, res) => {
  Invoice.getAll((err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
};

exports.getInvoiceDetails = (req, res) => {
  Invoice.getById(req.params.id, (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
};

exports.createInvoice = (req, res) => {

  console.log("REQ BODY:", req.body); // DEBUG

  if (!req.body || !req.body.items) {
    return res.status(400).json({
      error: "Invalid request: items missing"
    });
  }

  Invoice.create(req.body, (err, result) => {
    if (err) {
      console.error("INVOICE ERROR:", err);
      return res.status(500).json(err);
    }

    res.json(result);
  });
};
