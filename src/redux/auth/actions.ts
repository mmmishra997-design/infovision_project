
export const login = (username: string, password: string) => async (dispatch: any) => {
  dispatch({ type: 'LOGIN_PENDING' });

  try {
   
    const users = [
      { username: 'madan', password: 'mohan', role: 'admin' },
      { username: 'siku', password: 'mishra', role: 'user' },
      { username: 'user2', password: 'pass123', role: 'user' },
    ];

    const user = users.find(u => u.username === username && u.password === password);

    if (!user) throw new Error('Invalid credentials');

    
    const token = 'demo-token-' + user.username;

    dispatch({
      type: 'LOGIN_SUCCESS',
      payload: {
        user: { username: user.username, role: user.role },
        token,
      },
    });
  } catch (err: any) {
    dispatch({ type: 'LOGIN_ERROR', payload: err.message });
  }
};


export const logout = () => ({ type: 'LOGOUT' });
