const BASE_URL = "https://api-failure-backend.onrender.com/api";

const fetchJson = async (endpoint) => {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), 12000); // 12-second timeout

  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      signal: controller.signal,
      headers: {
        "Accept": "application/json",
      }
    });

    clearTimeout(id);

    if (!response.ok) {
      throw new Error(`API error: ${response.status} ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    clearTimeout(id);
    console.error(`Fetch failed for ${endpoint}:`, error);
    throw error;
  }
};

export const getDashboard = () => fetchJson("/dashboard");
export const getAlerts = () => fetchJson("/alerts");
export const getTimeline = () => fetchJson("/timeline");
export const getFixes = () => fetchJson("/fixes");
