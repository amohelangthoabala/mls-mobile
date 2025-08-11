import { useMutation } from '@tanstack/react-query';
import { login as loginApi, logout as logoutApi } from '@/services/authService';
import { storeToken, storeUser, clearStorage } from '@/util/storage';
import { LoginResponse } from '@/types/auth';

export function useAuth() {
  // Login mutation
  const loginMutation = useMutation({
    mutationFn: async ({ phone, password }: { phone: string; password: string }) => {
      const { data } = await loginApi(phone, password);
      await storeToken(data.token);
      await storeUser(data.user);
      return data as LoginResponse;
    },
  });

  // Logout mutation
  const logoutMutation = useMutation({
    mutationFn: async () => {
      try {
        await logoutApi();
      } finally {
        await clearStorage();
      }
    },
  });

  return {
    login: loginMutation.mutateAsync,
    loading: loginMutation.isPending,
    error: loginMutation.error
      ? (loginMutation.error as any).response?.data?.message || 'Login failed'
      : null,
    logout: logoutMutation.mutateAsync,
    loggingOut: logoutMutation.isPending,
  };
}