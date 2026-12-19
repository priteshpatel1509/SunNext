const mongoose = require("mongoose");

// Collection name is fixed to "home" so it matches the document.
const homeSchema = new mongoose.Schema(
  {
    key: { type: String, default: "home", unique: true },
    title: String,
    banner: { heading: String, subheading: String, buttonText: String },
    highlights: [{ title: String, text: String }],
    stats: [{ value: String, label: String }],
    steps: [{ title: String, text: String }],
    offers: [{ title: String, text: String, code: String }],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Home", homeSchema, "home");
