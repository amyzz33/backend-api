const axios = require("axios");

/* 🧠 SIMPLE CACHE (in-memory) */
const cache = {};

const geocodeAddress = async (address) => {
  try {
    if (!address) throw new Error("Address is required");

    /* ✅ CHECK CACHE */
    if (cache[address]) {
      return cache[address];
    }

    const response = await axios.get(
      "https://maps.googleapis.com/maps/api/geocode/json",
      {
        params: {
          address,
          key: process.env.GOOGLE_MAPS_API_KEY
        }
      }
    );

    if (
      response.data.status !== "OK" ||
      !response.data.results.length
    ) {
      throw new Error("Invalid location");
    }

    const location = response.data.results[0].geometry.location;

    const coords = {
      type: "Point",
      coordinates: [location.lng, location.lat]
    };

    /* 💾 SAVE TO CACHE */
    cache[address] = coords;

    return coords;

  } catch (error) {
    console.error("Geocode error:", error.message);

    /* ⚠️ FALLBACK */
    return {
      type: "Point",
      coordinates: [0, 0] // default fallback
    };
  }
};

module.exports = geocodeAddress;