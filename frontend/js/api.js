const BASE_URL = "http://localhost:5000";

async function apiRequest(endpoint, method, data) {
  const res = await fetch(BASE_URL + endpoint, {
    method,
    headers: { "Content-Type": "application/json" },
    body: data ? JSON.stringify(data) : null
  });

  return res.json();
}
