import React, { useState, useEffect } from 'react';
import { Box, Typography, Button, TextField, CircularProgress, Alert } from '@mui/material';
import { useSelector, useDispatch } from 'react-redux';
import { AppState } from '../redux/store';
import { createProduct } from '../redux/products/actions';
import { Product } from '../types';

const AdminPage: React.FC = () => {
  const userRole = useSelector((state: AppState) => state.auth.user?.role);
  const loading = useSelector((state: AppState) => state.products.loading);
  const error = useSelector((state: AppState) => state.products.error);
  const products = useSelector((state: AppState) => state.products.list);

  const dispatch = useDispatch<any>();

  const [form, setForm] = useState<Product>({
    id: 0,
    title: '',
    price: 0,
    description: '',
    category: '',
    image: '',
  });

  const [success, setSuccess] = useState(false);

  // ✅ Hook is always called
  useEffect(() => {
    if (products.length > 0 && products[products.length - 1].title === form.title) {
      setSuccess(true);
      setForm({ id: 0, title: '', price: 0, description: '', category: '', image: '' }); // reset form
      setTimeout(() => setSuccess(false), 3000); // hide success after 3s
    }
  }, [products]); // always run after render

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    dispatch(createProduct(form));
  };

  
  if (userRole !== 'admin') return <div>Access Denied</div>;

  return (
    <Box p={4}>
      <Typography variant="h4" gutterBottom>
        Admin Dashboard
      </Typography>

      {success && <Alert severity="success" sx={{ mb: 2 }}>Product added successfully!</Alert>}
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      <Box mb={2}>
        <TextField label="Title" name="title" value={form.title} onChange={handleChange} fullWidth margin="normal" />
        <TextField label="Price" name="price" type="number" value={form.price} onChange={handleChange} fullWidth margin="normal" />
        <TextField label="Description" name="description" value={form.description} onChange={handleChange} fullWidth margin="normal" />
        <TextField label="Category" name="category" value={form.category} onChange={handleChange} fullWidth margin="normal" />
        <TextField label="Image URL" name="image" value={form.image} onChange={handleChange} fullWidth margin="normal" />
      </Box>

      <Button variant="contained" color="primary" onClick={handleSubmit} disabled={loading}>
        {loading ? <CircularProgress size={24} /> : 'Add New Product'}
      </Button>
    </Box>
  );
};

export default AdminPage;
