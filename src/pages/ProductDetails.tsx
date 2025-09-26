import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProductById } from '../redux/products/actions';
import { AppState } from '../redux/store';
import { Box, Typography, Button, CircularProgress } from '@mui/material';
import { addToCart } from '../redux/cart/actions';


const ProductDetails: React.FC = () => {
const { id } = useParams<{ id: string }>();
const dispatch = useDispatch<any>();
const { selected, loading } = useSelector((s: AppState) => s.products);


useEffect(() => { if (id) dispatch(fetchProductById(Number(id))); }, [dispatch, id]);


if (loading || !selected) return <CircularProgress />;


return (
<Box sx={{ display: 'flex', gap: 4 }}>
<img src={selected.image} alt={selected.title} style={{ width: 300, objectFit: 'contain' }} />
<Box>
<Typography variant="h5">{selected.title}</Typography>
<Typography variant="subtitle1">${selected.price.toFixed(2)}</Typography>
<Typography>{selected.description}</Typography>
<Button variant="contained" sx={{ mt: 2 }} onClick={() => dispatch(addToCart({ product: selected, quantity: 1 }))}>Add to cart</Button>
</Box>
</Box>
);
};


export default ProductDetails;