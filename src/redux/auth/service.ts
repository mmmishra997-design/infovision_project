
import api from '../../api/api';

interface LoginResponse {
  token: string;
}

export const authService = {
  login: async (username: string, password: string): Promise<LoginResponse> => {
    // Replace with your API if needed
    const res = await api.post('/auth/login', { username, password });
    return res.data;
  },
};
