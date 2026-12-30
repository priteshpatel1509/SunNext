import React, { useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Button } from "shared-ui";
import usePages from "../hooks/usePages.js";
import PageState from "../components/PageState.jsx";
import Banner from "../components/Banner.jsx";

const SERVICE_IMAGES = {
  "solar-panels": { src: "solar-panels-sun.png", alt: "Solar panels with sunlight reflecting from the surface" },
  "solar-batteries": { src: "solar-farm-sunset.png", alt: "Solar array at sunset" },
  "smart-air-conditioning": { src: "solar-powered-homes.png", alt: "Homes fitted with rooftop solar panels" },
  "hot-water": { src: "solar-panels-field.png", alt: "Solar panels surrounded by greenery" },
  "led-lighting": { src: "residential-rooftop-solar.png", alt: "Residential rooftop solar installation" },
};

export default function ServiceDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { data, loading, error, reload } = usePages("services");
  const service = data && data.items.find((item) => item.slug === slug);

  useEffect(() => {
    if (service) document.title = service.name + " | Surya Sakti";
  }, [service]);

  if (loading || error || !data) {
    return <PageState loading={loading} error={error || (!loading && "Service content is missing.")} onRetry={reload} />;
  }
  if (!service) {
    return (
      <div className="container narrow center-text">
        <h1>Service not found</h1>
        <p>We could not find that service. Browse our complete range to find the right solution.</p>
        <Link to="/services">View all services</Link>
      </div>
    );
  }

  const image = SERVICE_IMAGES[service.slug] || SERVICE_IMAGES["solar-panels"];

  return (
    <>
      <Banner
        heading={service.name}
        subheading={service.tagline}
        buttonText="Check rebate eligibility"
        onButton={() => navigate("/eligibility?service=" + encodeURIComponent(service.slug))}
        imageSrc={"/images/" + image.src}
      />
      <section className="container service-detail">
        <div>
          <p className="eyebrow">Designed around your energy use</p>
          <h2 className="section-title">{service.tagline}</h2>
          <p className="service-detail-description">{service.description}</p>
          <h3>Why choose this solution</h3>
          <ul className="ticks">
            {service.benefits.map((benefit) => <li key={benefit}>{benefit}</li>)}
          </ul>
          <div className="service-detail-facts">
            <p><span>Typical saving</span><strong>{service.typicalSaving}</strong></p>
            <p><span>Warranty</span><strong>{service.warranty}</strong></p>
            <p><span>Suitable for</span><strong>{service.suitableFor}</strong></p>
          </div>
          <div className="row-gap">
            <Button onClick={() => navigate("/eligibility?service=" + encodeURIComponent(service.slug))}>
              Check eligibility
            </Button>
            <Link className="secondary-link" to="/services">Explore all services</Link>
          </div>
        </div>
        <img className="service-detail-image" src={"/images/" + image.src} alt={image.alt} />
      </section>
    </>
  );
}
