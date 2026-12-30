import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "shared-ui";
import usePages from "../hooks/usePages.js";
import PageState from "../components/PageState.jsx";
import Banner from "../components/Banner.jsx";

export default function Rebates() {
  const { data, loading, error, reload } = usePages("rebates");
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Rebates & eligibility | Surya Sakti";
  }, []);

  if (loading || error || !data) {
    return <PageState loading={loading} error={error || (!loading && "Rebate information is missing.")} onRetry={reload} />;
  }

  return (
    <>
      <Banner
        heading={data.banner.heading}
        subheading={data.banner.subheading}
        buttonText={data.banner.buttonText}
        onButton={() => navigate("/eligibility")}
        imageSrc="/images/solar-farm-sunset.png"
      />
      <section className="container">
        <p className="rebate-intro">{data.intro}</p>
        <p className="rebate-notice">
          Rebate availability, amounts and requirements vary by location and can change. This information is general guidance,
          not a guarantee of eligibility or a confirmed rebate amount.
        </p>
      </section>
      <section className="container">
        <h2 className="section-title">How to get started</h2>
        <div className="grid grid-4">
          {data.steps.map((step, index) => (
            <article className="card rebate-step" key={step.title}>
              <span className="step-no">{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="container rebate-checklist">
        <div>
          <h2 className="section-title">What may affect eligibility?</h2>
          <ul className="ticks">
            {data.checklist.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <p>These are common considerations only. The relevant program sets its own eligibility rules.</p>
          <Button onClick={() => navigate("/eligibility")}>Check your eligibility</Button>
        </div>
        <div className="rebate-note-card">
          <span className="eyebrow">Need a hand?</span>
          <h3>We can help you check the details.</h3>
          <p>Tell us your area and the upgrade you are considering. Our team can help identify what needs to be verified.</p>
        </div>
      </section>
    </>
  );
}
