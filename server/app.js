const express = require("express");
const app = express();
const db = require("./config/db");
const fs = require("fs");

app.use(express.json());
app.use(express.static("public"));

// Run schema
const schema = fs.readFileSync("./database/schema.sql").toString();
db.exec(schema);
const productRoutes = require("./routes/productRoutes");

// Test route
app.get("/api/test", (req, res) => {
  res.send("API working 🚀");
});
app.use("/api/products", productRoutes);

app.listen(5000, "0.0.0.0", () => {
  console.log("Server running on port 5000");
});
