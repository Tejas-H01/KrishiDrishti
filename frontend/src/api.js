const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

export const fetchDashboardData = async (commodity = 'onion') => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500));

  try {
    const response = await fetch(`${API_BASE}/api/dashboard-data?commodity=${commodity}`);
    if (!response.ok) {
        throw new Error('Network response was not ok');
    }
    return await response.json();
  } catch (error) {
    console.error("Error fetching dashboard data from backend API:", error);
    throw error;
  }
};

export const simulateForecast = async (payload) => {
  try {
    const response = await fetch(`${API_BASE}/api/simulate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (!response.ok) {
      throw new Error('Simulation request failed');
    }
    return await response.json();
  } catch (error) {
    console.error("Error calling simulation API:", error);
    throw error;
  }
};
