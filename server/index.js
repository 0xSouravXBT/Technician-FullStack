const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

// load .env located in the server directory, not the workspace root
require("dotenv").config({ path: path.resolve(__dirname, ".env") });

const app = express();

app.use(cors());
app.use(express.json());

// Connect MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// Simple test route
app.get("/", (req, res) => {
  res.send("Backend Running");
});

// make a health check available under the proxied path
app.get("/api", (req, res) => {
  res.json({ status: "ok" });
});

// Routes
app.use("/api/auth", require("./routes/auth"));

// Listen
app.listen(process.env.PORT, () => {
  console.log("Server running on port", process.env.PORT);
});