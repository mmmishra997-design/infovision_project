import React, { useEffect } from 'react';
import { Box, CircularProgress, Button } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import ProductCard from '../components/ProductCard';
import { fetchProducts } from '../redux/products/actions';
import { AppState } from '../redux/store';
import { addToCart } from '../redux/cart/actions';
import { useNavigate } from 'react-router-dom';

const Home: React.FC = () => {
  const dispatch = useDispatch<any>();
  const navigate = useNavigate();

  const { list, loading } = useSelector((s: AppState) => s.products);
  const userRole = useSelector((s: AppState) => s.auth.user?.role);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (loading) return <CircularProgress />;

  return (
    <Box p={2}>
      {/* Admin dashboard link */}
      {userRole === 'admin' && (
        <Box mb={2}>
          <Button
            variant="contained"
            color="primary"
            onClick={() => navigate('/admin')}
          >
            Go to Admin Dashboard
          </Button>
        </Box>
      )}

      {/* Products grid */}
      <Box display="flex" flexWrap="wrap" gap={2} justifyContent="center">
        {list.map((p) => (
          <Box
            key={p.id}
            flexBasis={{ xs: '100%', sm: '48%', md: '30%', lg: '22%' }}
            flexGrow={1}
          >
            <ProductCard
              product={p}
              onAdd={() => dispatch(addToCart({ product: p, quantity: 1 }))}
            />

           
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default Home;
