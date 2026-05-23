// Configuration to switch between Mock API (LocalStorage) and Java Spring Boot Backend API

export const CONFIG = {
  // Set this to true to run fully client-side using localStorage persistence (works out of the box)
  // Set this to false to send actual HTTP requests to your Java Spring Boot REST API
  USE_MOCK_API: true,
  
  // Default Spring Boot server port is 8080
  API_BASE_URL: 'http://localhost:8080/api'
};
