require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");
const restaurantRoutes = require("./routes/restaurants");

const app = express();
app.use(express.json());

// Routes
app.use("/restaurants", restaurantRoutes);

// Connect to MongoDB
connectDB();

const PORT = process.env.PORT || 3000;

// ✅ Quick test route
app.get("/", (req, res) => {
  res.send("Lab3 server is running ✅");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
