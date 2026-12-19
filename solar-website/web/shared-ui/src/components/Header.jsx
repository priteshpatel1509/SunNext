import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";

// links: [{ to: "/", label: "Home" }]
export default function Header({ brand, links = [], cta }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sui-header">
      <div className="sui-header-inner">
        <Link to="/" className="sui-brand" onClick={() => setOpen(false)}>
          <span className="sui-brand-mark" aria-hidden="true" />
          {brand}
        </Link>

        <button className="sui-menu-btn" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
          {open ? "Close" : "Menu"}
        </button>

        <nav className={"sui-nav" + (open ? " is-open" : "")}>
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === "/"} onClick={() => setOpen(false)}>
              {l.label}
            </NavLink>
          ))}
          {cta}
        </nav>
      </div>
    </header>
  );
}
