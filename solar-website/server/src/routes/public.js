const express = require("express");
const { getPages, saveEnquiry } = require("../store");

const router = express.Router();

// GET /api/public/pages                 -> { home, services, rebates }
// GET /api/public/pages?page=home       -> { home }
// GET /api/public/pages?page=rebates    -> { rebates }
router.get("/pages", async (req, res, next) => {
  try {
    const { page } = req.query;
    if (page && !["home", "services", "rebates"].includes(page)) {
      return res.status(400).json({ message: "Unknown page. Use home, services, or rebates." });
    }
    res.json(await getPages(page));
  } catch (err) {
    next(err);
  }
});

function validateEnquiry(body = {}) {
  const name = String(body.name || "").trim();
  const phone = String(body.phone || "").trim();
  const email = String(body.email || "").trim();
  const service = String(body.service || "").trim();
  const message = String(body.message || "").trim();

  if (!name) return { error: "Please enter your name." };
  if (name.length > 80) return { error: "Name is too long (80 letters at most)." };
  if (!phone) return { error: "Please enter your phone number." };
  if (!/^[+]?[0-9\s-]{8,15}$/.test(phone)) return { error: "Phone number should have 8 to 15 digits." };
  if (email && !/^\S+@\S+\.\S+$/.test(email)) return { error: "That email address does not look right." };
  if (message.length > 1000) return { error: "Message is too long (1000 letters at most)." };

  return { data: { name, phone, email, service, message } };
}

// POST /api/public/enquiries
router.post("/enquiries", async (req, res, next) => {
  try {
    const { error, data } = validateEnquiry(req.body);
    if (error) return res.status(400).json({ message: error });
    const saved = await saveEnquiry(data);
    res.status(201).json({ message: "Thank you! We will call you within one working day.", id: saved.id });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
