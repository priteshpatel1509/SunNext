import React, { useEffect } from "react";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import { Header, Footer } from "shared-ui";
import { SITE, NAV } from "./config.js";
import Home from "./pages/Home.jsx";
import Services from "./pages/Services.jsx";
import ServiceDetail from "./pages/ServiceDetail.jsx";
import Rebates from "./pages/Rebates.jsx";
import Eligibility from "./pages/Eligibility.jsx";

function NotFound() {
  return (
    <div className="container narrow center-text">
      <h1>Page not found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link to="/">Go to the home page</Link>
    </div>
  );
}

export default function App() {
  const { pathname } = useLocation();

  // Start every page at the top when the visitor changes page.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <Header brand={SITE.brand} links={NAV} />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          <Route path="/rebates" element={<Rebates />} />
          <Route path="/eligibility" element={<Eligibility />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer
        brand={SITE.brand}
        about={SITE.about}
        links={NAV}
        contact={{ phone: SITE.phone, email: SITE.email, address: SITE.address, hours: SITE.hours }}
      />
    </>
  );
}
