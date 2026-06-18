export type User = {
  id: string;
  email: string;
  name: string;
  avatar?: string | null;
  role: 'user' | 'admin';
  createdAt?: string;
};

export type AuthResponse = {
  token: string;
  user: User;
};
