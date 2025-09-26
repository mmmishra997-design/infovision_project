import React, { useState } from 'react';
import { Box, Typography, TextField, Button } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { AppState } from '../redux/store';
import { clearCart } from '../redux/cart/actions';
import { validateEmail } from '../utils/validators';
import { useNavigate } from 'react-router-dom';

const Checkout: React.FC = () => {
  const items = useSelector((s: AppState) => s.cart.items);
  const dispatch = useDispatch();
  const navigate = useNavigate(); 
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = () => {
    if (!name || !validateEmail(email)) {
      setError('Please enter valid name and email');
      return;
    }
    
    alert(`Order placed for ${name} (email: ${email}). Items: ${items.length}`);
    dispatch(clearCart() as any);
    navigate('/'); 
  };

  return (
    <Box>
      <Typography variant="h4">Checkout</Typography>
      <TextField
        label="Name"
        fullWidth
        value={name}
        onChange={(e) => setName(e.target.value)}
        sx={{ my: 2 }}
      />
      <TextField
        label="Email"
        fullWidth
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        sx={{ my: 2 }}
      />
      {error && <Typography color="error">{error}</Typography>}
      <Button variant="contained" onClick={handleSubmit}>
        Place Order (Mock)
      </Button>
    </Box>
  );
};

export default Checkout;
