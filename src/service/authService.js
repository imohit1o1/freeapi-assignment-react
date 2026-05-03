const API_BASE = 'https://api.freeapi.app/api/v1/users';

export const register = async (userData) => {
    const response = await fetch(`${API_BASE}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
    });
    return response.json();
};

export const login = async (username, password) => {
    const response = await fetch(`${API_BASE}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
    });
    return response.json();
};

export const logout = async (token) => {
    const response = await fetch(`${API_BASE}/logout`, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${token}`
        }
    });
    return response.json();
};

export const getCurrentUser = async (token) => {
    const response = await fetch(`${API_BASE}/current-user`, {
        headers: {
            'Authorization': `Bearer ${token}`
        }
    });
    return response.json();
};
