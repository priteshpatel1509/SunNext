import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Button, Input } from "shared-ui";
import { api } from "../api.js";
import usePages from "../hooks/usePages.js";
import PageState from "../components/PageState.jsx";

const INITIAL = {
  name: "",
  phone: "",
  email: "",
  area: "",
  propertyType: "home",
  propertyAuthority: "owner",
  service: "",
};

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Please enter your name.";
  else if (values.name.trim().length > 80) errors.name = "Name is too long (80 letters at most).";
  if (!values.phone.trim()) errors.phone = "Please enter your phone number.";
  else if (!/^[+]?[0-9\s-]{8,15}$/.test(values.phone.trim())) errors.phone = "Phone number should have 8 to 15 digits.";
  if (values.email.trim() && !/^\S+@\S+\.\S+$/.test(values.email.trim())) errors.email = "That email address does not look right.";
  if (!values.area.trim()) errors.area = "Please enter your city, region or postcode.";
  else if (values.area.trim().length > 120) errors.area = "Please keep your location to 120 characters or fewer.";
  return errors;
}

export default function Eligibility() {
  const { data, loading, error, reload } = usePages("services");
  const [searchParams] = useSearchParams();
  const [values, setValues] = useState({ ...INITIAL, service: searchParams.get("service") || "" });
  const [errors, setErrors] = useState({});
  const [checking, setChecking] = useState(false);
  const [result, setResult] = useState(null);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    document.title = "Check rebate eligibility | Surya Sakti";
  }, []);

  useEffect(() => {
    const requestedService = searchParams.get("service") || "";
    setValues((current) => ({ ...current, service: requestedService }));
  }, [searchParams]);

  if (loading || error || !data) {
    return <PageState loading={loading} error={error || (!loading && "Service information is missing.")} onRetry={reload} />;
  }

  const options = [{ value: "", label: "Choose an upgrade" }, ...data.items.map((service) => ({ value: service.slug, label: service.name }))];

  function change(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  }

  async function submit(event) {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    setFormError("");
    setResult(null);
    if (Object.keys(found).length) return;

    setChecking(true);
    const reviewMessage = [
      "Rebate eligibility review request",
      "Area: " + values.area.trim(),
      "Property: " + values.propertyType,
      "Authority: " + values.propertyAuthority,
    ].join(". ");
    try {
      await api.post("/public/enquiries", {
        name: values.name,
        phone: values.phone,
        email: values.email,
        service: values.service,
        message: reviewMessage,
      });
      setResult({
        ready: values.propertyAuthority !== "not-authorized",
        message: values.propertyAuthority === "not-authorized"
          ? "You may need the property owner's permission before an energy upgrade can be assessed. Our team can still explain the next steps."
          : "Your details are ready for a local program review. We will verify current rules for your area and selected upgrade before confirming whether you qualify.",
      });
    } catch (requestError) {
      setFormError(requestError.message);
    } finally {
      setChecking(false);
    }
  }

  return (
    <section className="container eligibility-layout">
      <div className="eligibility-copy">
        <span className="eyebrow">A helpful first step</span>
        <h1>Check your rebate eligibility</h1>
        <p>Share your location and project details for a preliminary review. Programs and rules vary, so we will confirm current requirements with you before making any recommendation.</p>
        <div className="rebate-notice">
          This check does not guarantee a rebate or calculate an amount. Final eligibility is determined by the relevant program.
        </div>
        <p><Link to="/rebates">Read about rebates and the documents to prepare</Link></p>
      </div>

      <form className="form-card eligibility-form" onSubmit={submit} noValidate>
        <h2>Tell us about your project</h2>
        <Input label="Your name" name="name" required value={values.name} onChange={change} error={errors.name} autoComplete="name" />
        <Input label="Phone number" name="phone" type="tel" required value={values.phone} onChange={change} error={errors.phone} autoComplete="tel" />
        <Input label="Email" name="email" type="email" value={values.email} onChange={change} error={errors.email} autoComplete="email" />
        <Input label="City, region or postcode" name="area" required value={values.area} onChange={change} error={errors.area} autoComplete="postal-code" />
        <Input
          label="Property type"
          name="propertyType"
          type="select"
          options={[{ value: "home", label: "Home" }, { value: "business", label: "Business" }]}
          value={values.propertyType}
          onChange={change}
        />
        <Input
          label="Your right to make this upgrade"
          name="propertyAuthority"
          type="select"
          options={[
            { value: "owner", label: "I own the property" },
            { value: "permission", label: "I have the owner's permission" },
            { value: "not-authorized", label: "I need to ask the owner" },
          ]}
          value={values.propertyAuthority}
          onChange={change}
        />
        <Input label="Upgrade you are considering" name="service" type="select" options={options} value={values.service} onChange={change} />
        <Button type="submit" loading={checking}>Check eligibility</Button>
        {formError && <p className="form-fail" role="alert">{formError}</p>}
        {result && (
          <div className={"eligibility-result" + (result.ready ? " is-ready" : "")} role="status" aria-live="polite">
            <h3>{result.ready ? "Review requested" : "One more step may be needed"}</h3>
            <p>{result.message}</p>
          </div>
        )}
      </form>
    </section>
  );
}
