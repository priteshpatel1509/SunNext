const mongoose = require("mongoose");

const servicesSchema = new mongoose.Schema(
  {
    key: { type: String, default: "services", unique: true },
    title: String,
    banner: { heading: String, subheading: String, buttonText: String },
    items: [
      {
        slug: String,
        name: String,
        tagline: String,
        description: String,
        benefits: [String],
        typicalSaving: String,
        warranty: String,
        suitableFor: String,
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Services", servicesSchema, "services");
