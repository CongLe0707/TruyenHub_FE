const API_BASE_URL = 'http://localhost:8080/api/user';

const generateRequestId = () => Math.random().toString(36).substring(2) + Date.now().toString(36);
const generateRequestTime = () => new Date().toISOString();

export const authApi = {
  login: async (userName: string, password: string) => {
    const payload = {
      requestId: generateRequestId(),
      requestTime: generateRequestTime(),
      data: { userName, password }
    };

    const response = await fetch(`${API_BASE_URL}/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    return response.json();
  },

  register: async (userName: string, email: string, numberPhone: string, password: string) => {
    const payload = {
      requestId: generateRequestId(),
      requestTime: generateRequestTime(),
      data: { userName, email, numberPhone, password }
    };

    const response = await fetch(`${API_BASE_URL}/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    return response.json();
  }
};
