import React from "react";
import { Button } from "shared-ui";

export default function Banner({ heading, subheading, buttonText, onButton, imageSrc }) {
  return (
    <section className="banner">
      <img className="banner-background" src={imageSrc} alt="" aria-hidden="true" fetchpriority="high" />
      <div className="banner-inner">
        <div className="banner-text">
          <span className="banner-eyebrow">Solar power for a brighter future</span>
          <h1>{heading}</h1>
          <p>{subheading}</p>
          {buttonText && <Button onClick={onButton}>{buttonText}</Button>}
        </div>
      </div>
    </section>
  );
}
