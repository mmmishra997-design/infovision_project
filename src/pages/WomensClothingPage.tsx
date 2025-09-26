import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppState } from "../redux/store";
import { fetchProducts } from "../redux/products/actions";
import { Box, CircularProgress, Typography } from "@mui/material";
import ProductCard from "../components/ProductCard";
import { addToCart } from "../redux/cart/actions";

const WomensClothingPage: React.FC = () => {
  const dispatch = useDispatch<any>();
  const { list, loading } = useSelector((s: AppState) => s.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (loading) return <CircularProgress />;

  const filtered = list.filter((p) => p.category.toLowerCase() === "women's clothing");

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 2 }}>
        Women&apos;s Clothing
      </Typography>

      <Box display="flex" flexWrap="wrap" gap={2} justifyContent="center">
        {filtered.map((p) => (
          <Box key={p.id} flexBasis={{ xs: "100%", sm: "48%", md: "30%", lg: "22%" }}>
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

export default WomensClothingPage;
