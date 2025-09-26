import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { AppState } from '../redux/store';
import { Box, Typography, IconButton, Button, TextField } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import { removeFromCart, updateQuantity, clearCart } from '../redux/cart/actions';
import { Link as RouterLink } from 'react-router-dom';

const Cart: React.FC = () => {
  const dispatch = useDispatch();
  const items = useSelector((state: AppState) => state.cart.items);

  const total = items.reduce((sum, i) => sum + i.quantity * i.product.price, 0);

  return (
    <Box>
      <Typography variant="h4">Your Cart</Typography>

      {items.length === 0 && (
        <Typography>
          No items. <Button component={RouterLink} to="/">Shop now</Button>
        </Typography>
      )}

      {items.map((i) => (
        <Box
          key={i.product.id}
          sx={{ display: 'flex', gap: 2, alignItems: 'center', my: 2 }}
        >
          <img
            src={i.product.image}
            alt={i.product.title}
            style={{ width: 80, height: 80, objectFit: 'contain' }}
          />
          <Typography>{i.product.title}</Typography>
          <TextField
            size="small"
            type="number"
            value={i.quantity}
            onChange={(e) =>
              dispatch(
                updateQuantity(
                  i.product.id,
                  Math.max(1, Number(e.target.value))
                ) as any 
              )
            }
            sx={{ width: 80 }}
          />
          <Typography>${(i.product.price * i.quantity).toFixed(2)}</Typography>
          <IconButton onClick={() => dispatch(removeFromCart(i.product.id) as any)}>
            <DeleteIcon />
          </IconButton>
        </Box>
      ))}

      <Typography variant="h6">Total: ${total.toFixed(2)}</Typography>

      <Button variant="contained" component={RouterLink} to="/checkout" disabled={items.length === 0} >
        Proceed to Checkout
      </Button>
      <Button sx={{ ml: 2 }} onClick={() => dispatch(clearCart() as any)}>
        Clear
      </Button>
    </Box>
  );
};

export default Cart;
