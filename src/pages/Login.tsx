import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { login } from '../redux/auth/actions';
import { AppState } from '../redux/store';
import { useNavigate } from 'react-router-dom';
import { Box, Button, TextField, CircularProgress } from '@mui/material';

const Login: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch<any>();
  const navigate = useNavigate();

  const authState = useSelector((state: AppState) => state.auth);
  const { loading, error, user } = authState;

  const handleLogin = () => {
    dispatch(login(username, password));
  };

 
  useEffect(() => {
    if (user) {
      if (user.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/home');
      }
    }
  }, [user, navigate]);

  return (
    <Box display="flex" flexDirection="column" gap={2} maxWidth={300} mx="auto" mt={10}>
      <TextField
        label="Username"
        value={username}
        onChange={e => setUsername(e.target.value)}
      />
      <TextField
        label="Password"
        type="password"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />
      <Button
        variant="contained"
        onClick={handleLogin}
        disabled={loading}
      >
        {loading ? <CircularProgress size={24} /> : 'Login'}
      </Button>
      {error && <Box color="red">{error}</Box>}
    </Box>
  );
};

export default Login;
