export interface User {
  id: number;
  name: string;
  phone: string;
  email: string;
  is_active: number;
  is_phone_verified: number;
  created_at: string;
}

export interface LoginResponse {
  user: User;
  token: string;
}
