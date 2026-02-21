const API_BASE = import.meta.env.VITE_API_URL;

const TOKEN_KEY = "corex_token";
const USER_KEY = "corex_user";

export const auth = {
  getToken: () => localStorage.getItem(TOKEN_KEY),
  set: ({ token, user }) => {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user || null));
    localStorage.setItem("isAdmin", "true");
  },
  clear: () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    localStorage.removeItem("isAdmin");
  },
};

export async function apiFetch(path, { method = "GET", body, authRequired = false } = {}) {
  const url = `${API_BASE}${path.startsWith("/") ? path : `/${path}`}`;

  const headers = {
    // مهم جداً حتى Laravel يعرف أنه API وما يحاول redirect
    Accept: "application/json",
    "X-Requested-With": "XMLHttpRequest",
  };

  let payload = body;
  const isFormData = body instanceof FormData;

  if (!isFormData && body && typeof body === "object") {
    headers["Content-Type"] = "application/json";
    payload = JSON.stringify(body);
  }

  if (authRequired) {
    const token = auth.getToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(url, {
    method,
    headers,
    body: method === "GET" ? undefined : payload,
  });

  const data = await res.json().catch(() => null);

  if (!res.ok) {
    const msg = data?.message || data?.error || "Request failed";
    throw new Error(msg);
  }

  return data;
}
