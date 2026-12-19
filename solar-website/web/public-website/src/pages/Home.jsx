import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import usePages from "../hooks/usePages.js";
import PageState from "../components/PageState.jsx";
import Banner from "../components/Banner.jsx";
import EnquiryForm from "../components/EnquiryForm.jsx";
import OfferPopup from "../components/OfferPopup.jsx";
import InstallBanner from "../components/InstallBanner.jsx";

export default function Home() {
  const { data, loading, error, reload } = usePages("all");
  const formRef = useRef(null);

  useEffect(() => {
    document.title = "Suryam Energy | Solar and energy saving solutions";
  }, []);

  const goToForm = () => formRef.current && formRef.current.scrollIntoView({ behavior: "smooth", block: "start" });

  if (loading || error || !data || !data.home) {
    return <PageState loading={loading} error={error || (!loading && "Home page content is missing.")} onRetry={reload} />;
  }

  const { home, services } = data;
  const serviceNames = services ? services.items.map((s) => s.name) : [];

  return (
    <>
      <Banner
        heading={home.banner.heading}
        subheading={home.banner.subheading}
        buttonText={home.banner.buttonText}
        onButton={goToForm}
      />

      <section className="container">
        <h2 className="section-title">{home.title}</h2>
        <div className="grid grid-4">
          {home.highlights.map((h) => (
            <div className="card" key={h.title}>
              <h3>{h.title}</h3>
              <p>{h.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="stats-band">
        <div className="container stats">
          {home.stats.map((s) => (
            <div key={s.label}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {services && (
        <section className="container">
          <h2 className="section-title">Our services</h2>
          <div className="grid grid-3">
            {services.items.map((s) => (
              <Link to="/services" className="card card-link" key={s.slug}>
                <h3>{s.name}</h3>
                <p>{s.tagline}</p>
                <span className="more">Learn more &rarr;</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="container">
        <h2 className="section-title">How it works</h2>
        <ol className="steps">
          {home.steps.map((s, i) => (
            <li key={s.title}>
              <span className="step-no">{i + 1}</span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="container narrow" ref={formRef} id="enquiry">
        <h2 className="section-title">Ask for a free quote</h2>
        <p className="lead center-text">Leave your details and we will call you within one working day.</p>
        <div className="form-card">
          <EnquiryForm services={serviceNames} />
        </div>
      </section>

      <OfferPopup offers={home.offers || []} onClaim={goToForm} />
      <InstallBanner />
    </>
  );
}
