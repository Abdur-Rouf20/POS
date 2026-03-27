const express = require("express");
const router = express.Router();
const controller = require("../controllers/invoiceController");

// CREATE invoice
router.post("/", controller.createInvoice);

// GET all invoices
router.get("/", controller.getInvoices);

// GET single invoice details
router.get("/:id", controller.getInvoiceDetails);

module.exports = router;
