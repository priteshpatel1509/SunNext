const mongoose = require("mongoose");

const enquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    phone: { type: String, required: true, trim: true },
    email: { type: String, trim: true, lowercase: true, default: "" },
    service: { type: String, trim: true, default: "" },
    message: { type: String, trim: true, maxlength: 1000, default: "" },
    source: { type: String, default: "website" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Enquiry", enquirySchema);
