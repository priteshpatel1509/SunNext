import React, { useEffect, useState } from "react";
import { Button } from "shared-ui";

const DISMISS_KEY = "install_dismissed";

// Small bar at the bottom of the screen, shown after the visitor scrolls down a bit.
// If the browser offers a real install prompt we use it, otherwise we show the
// "Add to Home screen" steps.
export default function InstallBanner() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [installEvent, setInstallEvent] = useState(null);
  const [showHelp, setShowHelp] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(DISMISS_KEY)) setDismissed(true);
    } catch (e) {
      /* ignore */
    }

    const onScroll = () => setVisible(window.scrollY > 500);
    const onPrompt = (e) => {
      e.preventDefault();
      setInstallEvent(e);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("beforeinstallprompt", onPrompt);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("beforeinstallprompt", onPrompt);
    };
  }, []);

  function dismiss() {
    setDismissed(true);
    try {
      sessionStorage.setItem(DISMISS_KEY, "1");
    } catch (e) {
      /* ignore */
    }
  }

  async function install() {
    if (installEvent) {
      installEvent.prompt();
      await installEvent.userChoice;
      setInstallEvent(null);
      dismiss();
    } else {
      setShowHelp(true);
    }
  }

  if (!visible || dismissed) return null;

  return (
    <div className="install-bar" role="region" aria-label="Install app">
      <div className="install-text">
        <strong>Get the app on your phone</strong>
        <span>{showHelp ? "Open your browser menu and choose Add to Home screen." : "Check your savings and book service faster."}</span>
      </div>
      <div className="install-actions">
        {!showHelp && <Button onClick={install}>Install app</Button>}
        <button className="install-close" onClick={dismiss} aria-label="Close">
          &times;
        </button>
      </div>
    </div>
  );
}
