import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button, Dialog, Table } from "shared-ui";
import usePages from "../hooks/usePages.js";
import PageState from "../components/PageState.jsx";
import Banner from "../components/Banner.jsx";
import EnquiryForm from "../components/EnquiryForm.jsx";

const SERVICE_IMAGES = {
  "solar-panels": { src: "solar-panels-sun.png", alt: "Solar panels with sunlight reflecting from the surface" },
  "solar-batteries": { src: "solar-farm-sunset.png", alt: "Solar array at sunset" },
  "smart-air-conditioning": { src: "solar-powered-homes.png", alt: "Homes fitted with rooftop solar panels" },
  "hot-water": { src: "solar-panels-field.png", alt: "Solar panels surrounded by greenery" },
  "led-lighting": { src: "residential-rooftop-solar.png", alt: "Residential rooftop solar installation" },
};

export default function Services() {
  const { data, loading, error, reload } = usePages("services");
  const [asking, setAsking] = useState(null); // name of the service in the pop-up, "" for general
  const [sent, setSent] = useState(false);

  useEffect(() => {
    document.title = "Services | Surya Sakti";
  }, []);

  if (loading || error || !data) {
    return <PageState loading={loading} error={error || (!loading && "Services content is missing.")} onRetry={reload} />;
  }

  const names = data.items.map((s) => s.name);
  const columns = [
    { key: "name", label: "Service" },
    { key: "typicalSaving", label: "Typical saving" },
    { key: "warranty", label: "Warranty" },
    { key: "suitableFor", label: "Suitable for" },
  ];

  function closePopup() {
    setAsking(null);
    setSent(false);
  }

  return (
    <>
      <Banner
        heading={data.banner.heading}
        subheading={data.banner.subheading}
        buttonText={data.banner.buttonText}
        onButton={() => setAsking("")}
        imageSrc="/images/solar-farm-sunset.png"
      />

      <section className="container">
        <h2 className="section-title">{data.title}</h2>

        {data.items.map((s, i) => {
          const image = SERVICE_IMAGES[s.slug] || SERVICE_IMAGES["solar-panels"];
          return (
            <article className={"service" + (i % 2 ? " flip" : "")} key={s.slug} id={s.slug}>
              <div className="service-visual">
                <img src={"/images/" + image.src} alt={image.alt} loading="lazy" />
                <span>{s.name}</span>
              </div>
              <div className="service-text">
                <h3>{s.name}</h3>
                <Link className="service-detail-link" to={"/services/" + s.slug}>
                  Explore {s.name.toLowerCase()} details
                </Link>
                <p className="tagline">{s.tagline}</p>
                <p>{s.description}</p>
                <ul className="ticks">
                  {s.benefits.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <Button variant="outline" onClick={() => setAsking(s.name)}>
                  Enquire about {s.name.toLowerCase()}
                </Button>
              </div>
              <div className="service-side">
                <span>Typical saving</span>
                <strong>{s.typicalSaving}</strong>
                <span>Warranty</span>
                <strong>{s.warranty}</strong>
              </div>
            </article>
          );
        })}
      </section>

      <section className="container">
        <h2 className="section-title">At a glance</h2>
        <Table columns={columns} rows={data.items} empty="No services listed yet." />
      </section>

      <Dialog open={asking !== null} title={asking ? "Enquire: " + asking : "Ask for a quote"} onClose={closePopup}>
        {sent ? (
          <>
            <p className="form-ok">Thank you! We will call you within one working day.</p>
            <Button onClick={closePopup}>Close</Button>
          </>
        ) : (
          <EnquiryForm services={names} defaultService={asking || ""} onSent={() => setSent(true)} />
        )}
      </Dialog>
    </>
  );
}
