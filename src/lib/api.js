const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? 'https://scic-nextjs-server.vercel.app' 
  : 'http://localhost:3001';

export const API_ENDPOINTS = {
  items: `${API_BASE_URL}/api/items`,
  health: `${API_BASE_URL}/api/health`
};