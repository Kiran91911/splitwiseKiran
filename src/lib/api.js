import { API_URL, STORAGE_KEYS } from "./constants.js";

class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
    this.name = "ApiError";
  }
}

function getToken() {
  return localStorage.getItem(STORAGE_KEYS.TOKEN);
}

function buildHeaders(requiresAuth = true) {
  const headers = { "Content-Type": "application/json" };
  if (requiresAuth) {
    const token = getToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

/**
 * Generic fetch wrapper with error handling
 * @param {string} endpoint
 * @param {object} options
 */
export async function apiFetch(endpoint, options = {}) {
  const { requiresAuth = true, body, ...rest } = options;

  const res = await fetch(`${API_URL}${endpoint}`, {
    ...rest,
    headers: buildHeaders(requiresAuth),
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!res.ok) {
    let errorMessage = `HTTP ${res.status}`;
    try {
      const data = await res.json();
      errorMessage = data.error || errorMessage;
    } catch {
      // ignore parse errors
    }
    throw new ApiError(errorMessage, res.status);
  }

  // Handle 204 No Content
  if (res.status === 204) return null;

  return res.json();
}

export { ApiError };

