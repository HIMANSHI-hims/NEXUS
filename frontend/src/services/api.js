
const API_BASE_URL = 'http://localhost:8000';

// Generic API request handler
async function apiRequest(endpoint) {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`);

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    return await response.json();

  } catch (error) {
    console.error('NEXUS API Error:', error);
    throw error;
  }
}

// Fetch all users
export function getUsers() {
  return apiRequest('/users');
}

// Fetch all orders
export function getOrders() {
  return apiRequest('/orders');
}

// Fetch all notifications
export function getNotifications() {
  return apiRequest('/notifications');
}

// Check API Gateway health
export function getGatewayHealth() {
  return apiRequest('/health');
}
export function getServicesHealth() {
  return apiRequest('/services/health');
}