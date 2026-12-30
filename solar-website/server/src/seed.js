// Run with: npm run seed --prefix server
// Replaces the Home and Services documents with the starter content.
require("dotenv").config();
const mongoose = require("mongoose");
const Home = require("./models/Home");
const Services = require("./models/Services");
const Rebates = require("./models/Rebates");
const content = require("./data/content");

(async () => {
  await mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/solar_website");
  await Home.deleteMany({});
  await Services.deleteMany({});
  await Rebates.deleteMany({});
  await Home.create(content.home);
  await Services.create(content.services);
  await Rebates.create(content.rebates);
  console.log("Home, Services, and Rebates content saved.");
  await mongoose.disconnect();
})().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
