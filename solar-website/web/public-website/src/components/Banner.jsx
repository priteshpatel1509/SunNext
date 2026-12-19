import React from "react";
import { Button } from "shared-ui";

// Top banner with the heading from the database and a simple drawn sun and panel.
export default function Banner({ heading, subheading, buttonText, onButton }) {
  return (
    <section className="banner">
      <div className="banner-inner">
        <div className="banner-text">
          <h1>{heading}</h1>
          <p>{subheading}</p>
          {buttonText && <Button onClick={onButton}>{buttonText}</Button>}
        </div>
        <svg className="banner-art" viewBox="0 0 320 240" role="img" aria-label="Sun shining on a solar panel">
          <circle cx="240" cy="62" r="34" fill="#e8a317" />
          <g stroke="#e8a317" strokeWidth="5" strokeLinecap="round">
            <line x1="240" y1="8" x2="240" y2="18" />
            <line x1="286" y1="62" x2="296" y2="62" />
            <line x1="194" y1="62" x2="184" y2="62" />
            <line x1="272" y1="30" x2="279" y2="23" />
            <line x1="208" y1="30" x2="201" y2="23" />
          </g>
          <polygon points="40,210 90,120 280,120 250,210" fill="#2c6a52" stroke="#e6efe9" strokeWidth="3" />
          <g stroke="#e6efe9" strokeWidth="2" opacity="0.8">
            <line x1="65" y1="165" x2="265" y2="165" />
            <line x1="152" y1="120" x2="145" y2="210" />
            <line x1="215" y1="120" x2="198" y2="210" />
            <line x1="102" y1="120" x2="92" y2="210" />
          </g>
        </svg>
      </div>
    </section>
  );
}
