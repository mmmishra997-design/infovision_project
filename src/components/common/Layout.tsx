import React from 'react';
import { Container, Box } from '@mui/material';
import Header from './Header';
import { useLocation } from 'react-router-dom';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();

  
  const hideHeader = location.pathname === '/';

  return (
    <Box>
      {!hideHeader && <Header />}
      <Container sx={{ mt: 4 }}>{children}</Container>
    </Box>
  );
};

export default Layout;
