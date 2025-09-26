import React from 'react';
import { Card, CardMedia, CardContent, Typography, CardActions, Button, Box } from '@mui/material';
import { Product } from '../types';
import { Link as RouterLink } from 'react-router-dom';
import StarIcon from '@mui/icons-material/Star';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const ProductCard: React.FC<{ product: Product; onAdd?: () => void }> = ({ product, onAdd }) => {
  
  const handleAdd = () => {
    if (onAdd) onAdd(); 
    toast.success(`${product.title} added to cart!`);
  };

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardMedia
        component="img"
        image={product.image}
        alt={product.title}
        sx={{ objectFit: 'contain', height: 200 }}
      />
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="subtitle1" noWrap>
          {product.title}
        </Typography>

        {product.rating && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <StarIcon sx={{ color: '#fbc02d', fontSize: 16 }} />
            <Typography variant="body2">
              {product.rating.rate} ({product.rating.count})
            </Typography>
          </Box>
        )}

        <Typography variant="body2">${product.price.toFixed(2)}</Typography>
      </CardContent>
      <CardActions>
        <Button size="small" component={RouterLink} to={`/product/${product.id}`}>
          View
        </Button>
        <Button size="small" onClick={handleAdd} disabled={!onAdd}>
          Add
        </Button>
      </CardActions>
    </Card>
  );
};

export default ProductCard;
