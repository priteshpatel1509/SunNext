import React, { useState } from "react";
import { Input, Button } from "shared-ui";
import { api } from "../api.js";

const empty = { name: "", phone: "", email: "", service: "", message: "" };

function check(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Please enter your name.";
  if (!values.phone.trim()) errors.phone = "Please enter your phone number.";
  else if (!/^[+]?[0-9\s-]{8,15}$/.test(values.phone.trim())) errors.phone = "Phone number should have 8 to 15 digits.";
  if (values.email.trim() && !/^\S+@\S+\.\S+$/.test(values.email.trim())) errors.email = "That email address does not look right.";
  return errors;
}

// services: list of service names for the drop-down. defaultService: pre-selected one.
export default function EnquiryForm({ services = [], defaultService = "", onSent }) {
  const [values, setValues] = useState({ ...empty, service: defaultService });
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState({ type: "", text: "" });

  const options = [{ value: "", label: "Not sure yet" }, ...services.map((s) => ({ value: s, label: s }))];

  function change(e) {
    setValues({ ...values, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: "" });
  }

  async function submit(e) {
    e.preventDefault();
    const found = check(values);
    setErrors(found);
    if (Object.keys(found).length) return;

    setSending(true);
    setResult({ type: "", text: "" });
    try {
      const res = await api.post("/public/enquiries", values);
      setResult({ type: "ok", text: res.message });
      setValues({ ...empty, service: defaultService });
      if (onSent) onSent();
    } catch (err) {
      setResult({ type: "error", text: err.message });
    } finally {
      setSending(false);
    }
  }

  return (
    <form onSubmit={submit} noValidate>
      <Input label="Your name" name="name" required value={values.name} onChange={change} error={errors.name} autoComplete="name" />
      <Input label="Phone number" name="phone" type="tel" required value={values.phone} onChange={change} error={errors.phone} autoComplete="tel" />
      <Input label="Email" name="email" type="email" value={values.email} onChange={change} error={errors.email} autoComplete="email" />
      <Input label="Service you are interested in" name="service" type="select" options={options} value={values.service} onChange={change} />
      <Input label="Message" name="message" type="textarea" value={values.message} onChange={change} placeholder="Tell us about your roof or your monthly bill" />

      <Button type="submit" loading={sending}>
        Send enquiry
      </Button>

      {result.text && (
        <p className={result.type === "ok" ? "form-ok" : "form-fail"} role="status">
          {result.text}
        </p>
      )}
    </form>
  );
}
