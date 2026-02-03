const mongoose = require("mongoose");

const RestaurantSchema = new mongoose.Schema(
  {
    address: {
      building: String,
      street: String,
      zipcode: String,
    },
    city: String,          // ✅ your data uses city
    cuisine: String,
    name: String,
    restaurant_id: String,
  },
  { collection: "Restaurants" } // ✅ EXACT Atlas collection name
);

module.exports = mongoose.model("Restaurant", RestaurantSchema);
