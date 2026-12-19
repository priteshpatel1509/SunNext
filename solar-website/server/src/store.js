// Small data layer. Uses MongoDB when it is connected.
// If MongoDB is not running, it falls back to in-memory data so the site
// still opens while you are developing. Enquiries sent in that mode are lost on restart.

const mongoose = require("mongoose");
const Home = require("./models/Home");
const Services = require("./models/Services");
const Enquiry = require("./models/Enquiry");
const content = require("./data/content");

const memory = { enquiries: [] };

const dbReady = () => mongoose.connection.readyState === 1;

async function getPages(which) {
  const wantHome = !which || which === "home";
  const wantServices = !which || which === "services";
  const result = {};

  if (dbReady()) {
    if (wantHome) result.home = await Home.findOne({ key: "home" }).lean();
    if (wantServices) result.services = await Services.findOne({ key: "services" }).lean();
  } else {
    if (wantHome) result.home = content.home;
    if (wantServices) result.services = content.services;
  }
  return result;
}

async function saveEnquiry(data) {
  if (dbReady()) {
    const doc = await Enquiry.create(data);
    return { id: String(doc._id) };
  }
  const id = "mem-" + (memory.enquiries.length + 1);
  memory.enquiries.push({ id, ...data, createdAt: new Date() });
  console.log("[enquiry saved in memory]", data.name, data.phone);
  return { id };
}

async function seedIfEmpty() {
  if (!dbReady()) return;
  if (!(await Home.countDocuments())) await Home.create(content.home);
  if (!(await Services.countDocuments())) await Services.create(content.services);
}

module.exports = { getPages, saveEnquiry, seedIfEmpty, dbReady };
