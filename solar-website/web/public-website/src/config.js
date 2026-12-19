// Company details used by the header, footer and forms. Change them here.
export const SITE = {
  brand: "Suryam Energy",
  about: "Solar and energy saving solutions for homes, shops and factories. Designed, installed and serviced by our own team.",
  phone: "+91 98765 43210",
  email: "hello@suryamenergy.example",
  address: "12 Station Road, Your City",
  hours: "Mon to Sat, 9 am to 6 pm",
};

export const NAV = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
];

// In development Vite forwards /api to the Express server (see vite.config.js).
// For a hosted site set VITE_API_URL, e.g. https://api.example.com/api
export const API_URL = import.meta.env.VITE_API_URL || "/api";
