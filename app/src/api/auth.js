// simple helper for authentication API calls
// base path can be overridden with an environment variable (useful when the frontend
// is deployed separately from the API). During development we proxy `/api` to port
// 5000 in `vite.config.js` so the base can remain relative.
const API_BASE = import.meta.env.VITE_API_URL
  ? `${import.meta.env.VITE_API_URL.replace(/\/+$/,'')}/auth`
  : '/api/auth';

export async function register(user) {
  const res = await fetch(`${API_BASE}/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(user),
  });
  const data = await res.json();
  if (!res.ok) {
    const err = new Error(data.message || 'Registration failed');
    err.response = data;
    throw err;
  }
  return data;
}

export async function login(credentials) {
  const res = await fetch(`${API_BASE}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials),
  });
  const data = await res.json();
  if (!res.ok) {
    const err = new Error(data.message || 'Login failed');
    err.response = data;
    throw err;
  }
  return data;
}