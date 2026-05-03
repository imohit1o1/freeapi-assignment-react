import { useState, useEffect, useCallback } from 'react';
import { getCurrentUser, login as apiLogin, logout as apiLogout } from '../service/authService';

export const useAuth = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(() => !!localStorage.getItem('accessToken'));

  const logout = useCallback(async () => {
    const token = localStorage.getItem('accessToken');
    if (token) {
      try {
        await apiLogout(token);
      } catch (err) {
        console.error('Logout failed', err);
      }
    }
    localStorage.removeItem('accessToken');
    setUser(null);
  }, []);

  const login = useCallback(async (username, password) => {
    const result = await apiLogin(username, password);
    if (result.success) {
      const { accessToken, user: userData } = result.data;
      localStorage.setItem('accessToken', accessToken);
      setUser(userData);
    }
    return result;
  }, []);

  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    if (!token) return;

    let ignore = false;
    getCurrentUser(token)
      .then((result) => {
        if (!ignore) {
          if (result.success) {
            setUser(result.data);
          } else {
            localStorage.removeItem('accessToken');
          }
          setLoading(false);
        }
      })
      .catch(() => {
        if (!ignore) {
          localStorage.removeItem('accessToken');
          setLoading(false);
        }
      });

    return () => { ignore = true; };
  }, []);

  return { user, loading, login, logout, setUser };
};

export default useAuth;
