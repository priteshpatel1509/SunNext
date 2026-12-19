import React from "react";

// variant: "primary" | "outline" | "light"
export default function Button({ variant = "primary", loading = false, disabled, children, className = "", ...rest }) {
  return (
    <button
      className={`sui-btn sui-btn-${variant} ${className}`}
      disabled={disabled || loading}
      {...rest}
    >
      {loading ? "Please wait..." : children}
    </button>
  );
}
