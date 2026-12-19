import React, { useEffect } from "react";

// Pop-up. Closes on the X button, the Escape key, or a click on the dark background.
export default function Dialog({ open, title, onClose, children }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="sui-overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="sui-dialog" role="dialog" aria-modal="true" aria-label={title}>
        <div className="sui-dialog-head">
          <h3>{title}</h3>
          <button className="sui-close" onClick={onClose} aria-label="Close">
            &times;
          </button>
        </div>
        <div className="sui-dialog-body">{children}</div>
      </div>
    </div>
  );
}
