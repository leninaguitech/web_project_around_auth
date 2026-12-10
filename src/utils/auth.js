// Todas las solicitudes de registro y autorización viven en este archivo.
const BASE_URL = "https://se-register-api.en.tripleten-services.com/v1";

const JSON_HEADERS = {
  "Content-Type": "application/json",
};

function checkResponse(res) {
  if (res.ok) {
    return res.json();
  }
  return Promise.reject(`Error: ${res.status}`);
}

// POST /signup -> { data: { email, _id } }
export function register(email, password) {
  return fetch(`${BASE_URL}/signup`, {
    method: "POST",
    headers: JSON_HEADERS,
    body: JSON.stringify({ email, password }),
  }).then(checkResponse);
}

// POST /signin -> { token }
export function authorize(email, password) {
  return fetch(`${BASE_URL}/signin`, {
    method: "POST",
    headers: JSON_HEADERS,
    body: JSON.stringify({ email, password }),
  }).then(checkResponse);
}

// GET /users/me -> { data: { email, _id } }
export function checkToken(token) {
  return fetch(`${BASE_URL}/users/me`, {
    method: "GET",
    headers: {
      ...JSON_HEADERS,
      Authorization: `Bearer ${token}`,
    },
  }).then(checkResponse);
}
