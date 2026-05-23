// Configuration to switch between Mock API (LocalStorage) and Java Spring Boot Backend API

export const CONFIG = {
  // Set this to false to send actual HTTP requests to your Java Spring Boot REST API
  USE_MOCK_API: false,
  
  // Your live Spring Boot backend URL running on Render
  API_BASE_URL: 'https://aura-backend-api-v3er.onrender.com/api'
};
