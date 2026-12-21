/**
 * serverApi.js
 * 
 * This file contains all the functions that talk to the OpsPulse backend API.
 * It uses the browser's built-in fetch() to make HTTP requests.
 * 
 * Backend base URL defaults to http://127.0.0.1:5001 (your Express server).
 * You can override it by adding VITE_API_BASE_URL to your .env file in the client folder.
 */

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:5001';

/**
 * Internal helper: sends a fetch request and handles the response.
 * - Throws an error if the HTTP response is not OK (status 4xx or 5xx).
 * - Returns the parsed JSON body.
 */
async function request(endpoint, options = {}) {
  const url = `${BASE_URL}${endpoint}`;

  const config = {
    headers: {
      'Content-Type': 'application/json',
    },
    ...options,
  };

  // Convert body object to JSON string for POST/PUT requests
  if (config.body && typeof config.body === 'object') {
    config.body = JSON.stringify(config.body);
  }

  try {
    const response = await fetch(url, config);

    // Try to read the body as JSON (even for error responses)
    let errorData;
    try {
      errorData = await response.json();
    } catch (_) {
      errorData = {};
    }

    if (!response.ok) {
      throw new Error(errorData.message || `Request failed with status ${response.status}`);
    }

    return errorData;
  } catch (error) {
    // Re-throw network errors and our custom errors so the UI can catch them
    throw error;
  }
}

/**
 * Get all servers from the backend.
 * @returns {Promise<Array>} List of server objects
 */
export const fetchServers = async () => {
  const data = await request('/api/servers');
  // Backend returns: { success: true, count, data: [...] }
  return Array.isArray(data.data) ? data.data : [];
};

/**
 * Get the health status of the backend and database.
 * @returns {Promise<Object>} Health status object
 */
export const fetchHealth = async () => {
  return request('/api/health');
};

/**
 * Create a new server.
 * @param {Object} serverData - Server fields: name, hostname, ipAddress, environment, healthCheckUrl
 * @returns {Promise<Object>} The newly created server object
 */
export const createServer = async (serverData) => {
  const data = await request('/api/servers', {
    method: 'POST',
    body: serverData,
  });
  return data.data;
};

/**
 * Update an existing server by ID.
 * @param {string} id - MongoDB _id of the server
 * @param {Object} serverData - Fields to update
 * @returns {Promise<Object>} The updated server object
 */
export const updateServer = async (id, serverData) => {
  const data = await request(`/api/servers/${id}`, {
    method: 'PUT',
    body: serverData,
  });
  return data.data;
};

/**
 * Delete a server by ID.
 * @param {string} id - MongoDB _id of the server
 * @returns {Promise<void>}
 */
export const deleteServer = async (id) => {
  await request(`/api/servers/${id}`, {
    method: 'DELETE',
  });
};
