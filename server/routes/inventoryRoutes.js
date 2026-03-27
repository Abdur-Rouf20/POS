const express = require("express");
const router = express.Router();
const controller = require("../controllers/inventoryController");

router.post("/", controller.addInventory);
router.get("/", controller.getInventory);

module.exports = router;
