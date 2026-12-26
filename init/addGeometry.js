const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "../.env") });

const mongoose = require("mongoose");
const Listing = require("../models/listing.js");
const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");

const geocoder = mbxGeocoding({ accessToken: process.env.MAP_TOKEN });
const dbUrl = process.env.ATLASDB_URL || "mongodb://127.0.0.1:27017/wanderlust";

async function main() {
  await mongoose.connect(dbUrl);

 const listings = await Listing.find({});
  console.log(`${listings.length} listings update karni hain`);

  for (const listing of listings) {
    const res = await geocoder
      .forwardGeocode({ query: `${listing.location}, ${listing.country}`, limit: 1 })
      .send();

    const feature = res.body.features[0];
    if (!feature) {
      console.log("Location nahi mili:", listing.title);
      continue;
    }

    await Listing.updateOne({ _id: listing._id }, { geometry: feature.geometry });
    console.log("Updated:", listing.title);
  }

  await mongoose.disconnect();
}

main().catch(async (err) => {
  console.error(err);
  await mongoose.disconnect();
});