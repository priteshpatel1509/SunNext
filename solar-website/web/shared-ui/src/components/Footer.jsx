import React from "react";
import { Link } from "react-router-dom";

export default function Footer({ brand, about, links = [], contact = {} }) {
  return (
    <footer className="sui-footer">
      <div className="sui-footer-inner">
        <div>
          <h4>{brand}</h4>
          <p>{about}</p>
        </div>
        <div>
          <h4>Pages</h4>
          <ul>
            {links.map((l) => (
              <li key={l.to}>
                <Link to={l.to}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul>
            {contact.phone && <li>Phone: {contact.phone}</li>}
            {contact.email && <li>Email: {contact.email}</li>}
            {contact.address && <li>{contact.address}</li>}
            {contact.hours && <li>{contact.hours}</li>}
          </ul>
        </div>
      </div>
      <p className="sui-copy">&copy; {new Date().getFullYear()} {brand}. All rights reserved.</p>
    </footer>
  );
}
