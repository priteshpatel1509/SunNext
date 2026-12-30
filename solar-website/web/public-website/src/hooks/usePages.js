import { useEffect, useState, useCallback } from "react";
import { api } from "../api.js";

// Loads page content from the API.
//   usePages("services") -> data is the services document
//   usePages("all")      -> data is { home, services, rebates }
// Returns { data, loading, error, reload } so the page can show all three states.
export default function usePages(page) {
  const [state, setState] = useState({ data: null, loading: true, error: "" });

  const load = useCallback(() => {
    setState({ data: null, loading: true, error: "" });
    const url = page === "all" ? "/public/pages" : "/public/pages?page=" + page;
    api
      .get(url)
      .then((res) => setState({ data: page === "all" ? res : res[page], loading: false, error: "" }))
      .catch((err) => setState({ data: null, loading: false, error: err.message }));
  }, [page]);

  useEffect(load, [load]);

  return { ...state, reload: load };
}
