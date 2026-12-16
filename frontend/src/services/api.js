
const API_BASE_URL = 'http://localhost:8000';

// ==============================
// GENERIC API REQUEST HANDLER
// ==============================

async function apiRequest(endpoint, method = 'GET', body = null) {
  try {
    const options = {
      method,
      headers: {
        'Content-Type': 'application/json'
      }
    };

    if (body !== null) {
      options.body = JSON.stringify(body);
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, options);

    if (!response.ok) {
      let errorMessage = `API Error: ${response.status}`;

      try {
        const errorData = await response.json();
        errorMessage = errorData.detail || errorMessage;
      } catch {
        // Keep the default error message
      }

      throw new Error(errorMessage);
    }

    return await response.json();

  } catch (error) {
    console.error('NEXUS API Error:', error);
    throw error;
  }
}


// ==============================
// USER SERVICE API FUNCTIONS
// ==============================

export function getUsers() {
  return apiRequest('/users');
}

export function getUser(userId) {
  return apiRequest(`/users/${userId}`);
}

export function createUser(userData) {
  return apiRequest('/users', 'POST', userData);
}

export function updateUser(userId, userData) {
  return apiRequest(`/users/${userId}`, 'PUT', userData);
}

export function deleteUser(userId) {
  return apiRequest(`/users/${userId}`, 'DELETE');
}


// ==============================
// ORDER SERVICE API FUNCTIONS
// ==============================

export function getOrders() {
  return apiRequest('/orders');
}

export function createAdminOrder(orderData) {
  return apiRequest('/admin/orders', 'POST', orderData);
}


// ==============================
// NOTIFICATION SERVICE API
// ==============================

export function getNotifications() {
  return apiRequest('/notifications');
}


// ==============================
// HEALTH MONITORING API
// ==============================

export function getGatewayHealth() {
  return apiRequest('/health');
}

export function getServicesHealth() {
  return apiRequest('/services/health');
}
