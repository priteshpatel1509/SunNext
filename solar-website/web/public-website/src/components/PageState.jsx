import React from "react";
import { Button } from "shared-ui";

// Shows the loading text or the error with a retry button.
// When the data is ready it renders nothing, so the page can show its content.
export default function PageState({ loading, error, onRetry }) {
  if (loading) {
    return (
      <div className="state-box" role="status">
        <div className="spinner" />
        <p>Loading, please wait...</p>
      </div>
    );
  }
  if (error) {
    return (
      <div className="state-box" role="alert">
        <p className="state-error">{error}</p>
        <Button variant="outline" onClick={onRetry}>
          Try again
        </Button>
      </div>
    );
  }
  return null;
}
