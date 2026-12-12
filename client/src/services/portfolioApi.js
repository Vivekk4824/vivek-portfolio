export const API_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

async function request(path, options) {
  const response = await fetch(`${API_URL}${path}`, options);

  if (!response.ok) {
    let message = `Request failed with status ${response.status}`;

    try {
      const body = await response.json();
      message = body.message || message;
    } catch {
      // Keep the HTTP status when the server does not return JSON.
    }

    throw new Error(message);
  }

  return response.json();
}

export async function getPortfolio() {
  return request("/portfolio");
}

export async function getHero() {
  return request("/portfolio/hero");
}

export async function getProjects() {
  return request("/portfolio/projects");
}

export async function getLeetCodeStats() {
  return request("/leetcode");
}

export async function uploadResume(file, adminKey) {
  const formData = new FormData();
  formData.append("resume", file);

  return request("/resume/upload", {
    method: "POST",
    headers: {
      "x-admin-key": adminKey
    },
    body: formData
  });
}