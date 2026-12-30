const mongoose = require("mongoose");

const rebatesSchema = new mongoose.Schema(
  {
    key: { type: String, default: "rebates", unique: true },
    title: String,
    banner: { heading: String, subheading: String, buttonText: String },
    intro: String,
    steps: [{ title: String, text: String }],
    checklist: [String],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Rebates", rebatesSchema, "rebates");
