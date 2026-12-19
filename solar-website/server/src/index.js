require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const publicRoutes = require("./routes/public");
const { seedIfEmpty, dbReady } = require("./store");

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/solar_website";

app.use(cors({ origin: process.env.CLIENT_ORIGIN || "http://localhost:5173" }));
app.use(express.json({ limit: "100kb" }));

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", database: dbReady() ? "connected" : "not connected" });
});

app.use("/api/public", publicRoutes);

app.use("/api", (req, res) => {
  res.status(404).json({ message: "That API address does not exist." });
});

// Any error that was not handled above ends up here.
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: "Something went wrong on our side. Please try again." });
});

async function start() {
  try {
    await mongoose.connect(MONGO_URI, { serverSelectionTimeoutMS: 3000 });
    console.log("MongoDB connected");
    await seedIfEmpty();
  } catch (err) {
    console.warn("MongoDB is not reachable (" + err.message + ").");
    console.warn("Running with built-in sample data. Start MongoDB to save enquiries.");
  }
  app.listen(PORT, () => console.log("API running on http://localhost:" + PORT));
}

start();
