import { getToken, clearToken } from "./jwt.js";

// const api = createApi("http://localhost:5000/api");
// const data = await api.get("/public/pages");
// Errors are thrown as normal Error objects whose message can be shown to the visitor.
export function createApi(baseUrl) {
  async function request(method, path, body) {
    const headers = { "Content-Type": "application/json" };
    const token = getToken();
    if (token) headers.Authorization = "Bearer " + token;

    let res;
    try {
      res = await fetch(baseUrl + path, {
        method,
        headers,
        body: body ? JSON.stringify(body) : undefined,
      });
    } catch (e) {
      throw new Error("Cannot reach the server. Please check your internet and try again.");
    }

    let data = {};
    try {
      data = await res.json();
    } catch (e) {
      /* empty or non-JSON reply */
    }

    if (res.status === 401) clearToken();
    if (!res.ok) throw new Error(data.message || "Something went wrong (code " + res.status + ").");
    return data;
  }

  return {
    get: (path) => request("GET", path),
    post: (path, body) => request("POST", path, body),
    put: (path, body) => request("PUT", path, body),
    del: (path) => request("DELETE", path),
  };
}
