import React from "react";

// One component for text inputs, text areas and drop-downs.
// type="textarea" or type="select" (pass options=[{value,label}]) switch the field.
export default function Input({ label, name, type = "text", required = false, error, options = [], ...rest }) {
  const id = "field-" + name;
  let field;

  if (type === "textarea") {
    field = <textarea id={id} name={name} rows={4} {...rest} />;
  } else if (type === "select") {
    field = (
      <select id={id} name={name} {...rest}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    );
  } else {
    field = <input id={id} name={name} type={type} {...rest} />;
  }

  return (
    <div className={"sui-field" + (error ? " has-error" : "")}>
      <label htmlFor={id}>
        {label}
        {required ? <span className="sui-req"> *</span> : <span className="sui-opt"> (optional)</span>}
      </label>
      {field}
      {error ? <p className="sui-error">{error}</p> : null}
    </div>
  );
}
