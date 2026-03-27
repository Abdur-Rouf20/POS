const express = require("express");
const app = express();
const db = require("./config/db");
const fs = require("fs");
const inventoryRoutes = require("./routes/inventoryRoutes");
const productRoutes = require("./routes/productRoutes");
const invoiceRoutes = require("./routes/invoiceRoutes");


app.use(express.json());

app.use("/api/products", productRoutes);
app.use("/api/inventory", inventoryRoutes);
app.use("/api/invoice", invoiceRoutes);

app.use(express.static("public"));




// Run schema
const schema = fs.readFileSync("./database/schema.sql").toString();
db.exec(schema);


// Test route
app.get("/api/test", (req, res) => {
  res.send("API working 🚀");
});
app.use("/api/products", productRoutes);


app.listen(5000, "0.0.0.0", () => {
  console.log("Server running on port 5000");
});
