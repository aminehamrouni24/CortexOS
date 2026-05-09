import { useAuthStore } from '@/stores/authStore';
import { useCallback } from 'react';

export const useAuth = () => {
  const user = useAuthStore((state) => state.user);
  const token = useAuthStore((state) => state.token);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const setUser = useAuthStore((state) => state.setUser);
  const setToken = useAuthStore((state) => state.setToken);
  const logout = useAuthStore((state) => state.logout);

  const login = useCallback(
    async (email: string, password: string) => {
      // API call would go here
      setUser({ id: '1', email, name: email, organizationId: 'org-1', role: 'user' });
      setToken('token');
    },
    [setUser, setToken]
  );

  return {
    user,
    token,
    isAuthenticated,
    login,
    logout,
  };
};
