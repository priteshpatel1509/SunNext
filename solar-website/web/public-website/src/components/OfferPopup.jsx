import React, { useEffect, useState } from "react";
import { Dialog, Button } from "shared-ui";

const DELAY_MS = 30 * 1000; // 30 seconds
const SEEN_KEY = "offer_seen";

// Opens once, 30 seconds after the home page loads, but only if the database has an offer.
export default function OfferPopup({ offers = [], onClaim }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!offers.length) return undefined;
    try {
      if (sessionStorage.getItem(SEEN_KEY)) return undefined;
    } catch (e) {
      /* storage blocked, show anyway */
    }
    const timer = setTimeout(() => setOpen(true), DELAY_MS);
    return () => clearTimeout(timer);
  }, [offers.length]);

  function close() {
    setOpen(false);
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch (e) {
      /* ignore */
    }
  }

  if (!offers.length) return null;
  const offer = offers[0];

  return (
    <Dialog open={open} title={offer.title} onClose={close}>
      <p>{offer.text}</p>
      {offer.code && (
        <p>
          Mention code <strong className="offer-code">{offer.code}</strong> when we call you.
        </p>
      )}
      <div className="row-gap">
        <Button
          onClick={() => {
            close();
            onClaim();
          }}
        >
          Claim this offer
        </Button>
        <Button variant="outline" onClick={close}>
          Maybe later
        </Button>
      </div>
    </Dialog>
  );
}
