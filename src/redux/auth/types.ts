
export interface User {
  username: string;
  role: 'admin' | 'enduser';
}

export interface AuthState {
  user: User | null;
  token: string | null;
  loading: boolean;
  error: string | null;
}
