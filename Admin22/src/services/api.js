
import { API_BASE } from "../constants/productConstants";

export async function request(path, options = {}) {
  const isFormData = options.body instanceof FormData;

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: isFormData
      ? options.headers || {}
      : {
          "Content-Type": "application/json",
          ...options.headers,
        },
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      data.message || "The request could not be completed."
    );
  }

  return data;
}
