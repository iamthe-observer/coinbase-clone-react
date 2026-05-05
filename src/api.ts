const API_URL = 'http://localhost:5000/api';

export const setAuthToken = (token: string) => {
  localStorage.setItem('token', token);
};

export const getAuthToken = () => {
  return localStorage.getItem('token');
};

export const clearAuthToken = () => {
  localStorage.removeItem('token');
};

const headers = (token?: string | null) => {
  const h: HeadersInit = {
    'Content-Type': 'application/json',
  };
  const currentToken = token || getAuthToken();
  if (currentToken) {
    h['Authorization'] = `Bearer ${currentToken}`;
  }
  return h;
};

export const api = {
  auth: {
    register: async (data: any) => {
      const res = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: headers(),
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(await res.text());
      return res.json();
    },
    login: async (data: any) => {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: headers(),
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(await res.text());
      return res.json();
    },
  },
  tasks: {
    getAll: async () => {
      const res = await fetch(`${API_URL}/tasks`, {
        method: 'GET',
        headers: headers(),
      });
      if (!res.ok) throw new Error(await res.text());
      return res.json();
    },
    create: async (data: any) => {
      const res = await fetch(`${API_URL}/tasks`, {
        method: 'POST',
        headers: headers(),
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(await res.text());
      return res.json();
    },
    delete: async (id: string) => {
      const res = await fetch(`${API_URL}/tasks/${id}`, {
        method: 'DELETE',
        headers: headers(),
      });
      if (!res.ok) throw new Error(await res.text());
      return res.json();
    },
  },
};
