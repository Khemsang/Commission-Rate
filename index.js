const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.json());

app.use("/api", require("./src/routes/product"));

mongoose.connect("mongodb://127.0.0.1:27017/shop");

app.get("/", (req, res) => {
  res.send("API is working ");
}); 
app.listen(5000, () => {
  console.log("Server running on port 5000");
});