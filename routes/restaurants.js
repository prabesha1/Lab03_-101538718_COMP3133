const express = require("express");
const Restaurant = require("../models/Restaurant");

const router = express.Router();

/**
 * 1) GET /restaurants
 * - If NO sortBy: return all restaurant details (all columns)
 * - If sortBy=ASC|DESC: return selected columns only and sort by restaurant_id
 */
router.get("/", async (req, res) => {
  try {
    const { sortBy } = req.query;

    // If sortBy is provided, do the special "selected columns + sort"
    if (sortBy) {
      const order = sortBy.toUpperCase() === "DESC" ? -1 : 1;

      const results = await Restaurant.find(
        {},
        {
          _id: 1,
          cuisine: 1,
          name: 1,
          borough: 1,
          restaurant_id: 1,
          "address.city": 1,
        }
      );

      // Format output per lab wording
      const cleaned = results.map((doc) => ({
        id: doc._id,
        cuisines: doc.cuisine, // matches lab wording
        name: doc.name,
        city: doc.address?.city || doc.borough || "", // fallback if dataset doesn't have city
        resturant_id: doc.restaurant_id, // matches lab typo "resturant_id"
      }));

      cleaned.sort((a, b) => {
        // restaurant_id is string: sort as number if possible
        const an = Number(a.resturant_id);
        const bn = Number(b.resturant_id);
        if (!Number.isNaN(an) && !Number.isNaN(bn)) return order * (an - bn);
        return order * a.resturant_id.localeCompare(b.resturant_id);
      });

      return res.json(cleaned);
    }

    // Default: all columns
    const restaurants = await Restaurant.find({});
    return res.json(restaurants);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

/**
 * 2) GET /restaurants/cuisine/:cuisine
 * Return all restaurant details by cuisine (all columns)
 */
router.get("/cuisine/:cuisine", async (req, res) => {
  try {
    const { cuisine } = req.params;
    const restaurants = await Restaurant.find({ cuisine });
    return res.json(restaurants);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

/**
 * 3) GET /restaurants/:cuisine
 * Special requirement:
 * - cuisines == Delicatessen
 * - city != Brooklyn (commonly borough is Brooklyn in this dataset)
 * - selected columns: cuisines, name, city; exclude id
 * - sort by name ASC
 *
 * The lab example is: /restaurants/Delicatessen
 */
router.get("/:cuisine", async (req, res) => {
  try {
    const { cuisine } = req.params;

    // Many seed datasets use "borough" instead of "city".
    // Lab says "city != Brooklyn" — we treat borough as city-equivalent if needed.
    const restaurants = await Restaurant.find(
      { cuisine, borough: { $ne: "Brooklyn" } },
      { _id: 0, cuisine: 1, name: 1, borough: 1 }
    ).sort({ name: 1 });

    // Format output columns like lab wording
    const cleaned = restaurants.map((r) => ({
      cuisines: r.cuisine,
      name: r.name,
      city: r.borough,
    }));

    return res.json(cleaned);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

module.exports = router;
