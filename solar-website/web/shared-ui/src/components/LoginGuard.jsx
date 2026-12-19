import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { isLoggedIn } from "../utils/jwt.js";

// Wrap a page that needs a signed-in user:
//   <Route path="/account" element={<LoginGuard><Account /></LoginGuard>} />
// If there is no valid token the visitor is sent to the login page and
// "from" remembers where they were, so they can be sent back after login
// (return-to-action). The public pages (Home, Services) do not use this guard.
export default function LoginGuard({ children, loginPath = "/login" }) {
  const location = useLocation();

  if (!isLoggedIn()) {
    return <Navigate to={loginPath} replace state={{ from: location.pathname + location.search }} />;
  }
  return children;
}
