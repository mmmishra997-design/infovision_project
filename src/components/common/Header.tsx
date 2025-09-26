import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Badge,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Divider,
  ListItemButton,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { useSelector, useDispatch } from 'react-redux';
import { AppState } from '../../redux/store';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { logout } from '../../redux/auth/actions'; 

const categories = [
  { name: "Home", path: "/home" },
  { name: "Men's Clothing", path: "/mens-clothing" },
  { name: "Women's Clothing", path: "/womens-clothing" },
  { name: "Jewelery", path: "/jewelery" },
  { name: "Electronics", path: "/electronics" },
];

const Header: React.FC = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const count = useSelector((s: AppState) =>
    s.cart.items.reduce((acc, it) => acc + it.quantity, 0)
  );

  const user = useSelector((s: AppState) => s.auth.user); 
  const dispatch = useDispatch<any>();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/'); 
    setDrawerOpen(false);
  };

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <IconButton
            edge="start"
            color="inherit"
            onClick={() => setDrawerOpen(true)}
            sx={{ mr: 2 }}
            aria-label="menu"
          >
            <MenuIcon />
          </IconButton>

          <Typography
            variant="h6"
            component={RouterLink}
            to="/"
            sx={{ textDecoration: 'none', color: 'inherit', flexGrow: 1 }}
          >
            E-Shop
          </Typography>

          <IconButton component={RouterLink} to="/cart" size="large" color="inherit">
            <Badge badgeContent={count} color="secondary">
              <ShoppingCartIcon />
            </Badge>
          </IconButton>
        </Toolbar>
      </AppBar>

      <Drawer anchor="left" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <List sx={{ width: 250 }}>
          <Typography variant="h6" sx={{ m: 2 }}>
            Categories
          </Typography>
          <Divider />
          {categories.map((c) => (
            <ListItem key={c.path} disablePadding>
              <ListItemButton
                component={RouterLink}
                to={c.path}
                onClick={() => setDrawerOpen(false)}
              >
                <ListItemText primary={c.name} />
              </ListItemButton>
            </ListItem>
          ))}

          
          {user && (
            <>
              <Divider />
              <ListItem disablePadding>
                <ListItemButton onClick={handleLogout}>
                  <ListItemText primary="Logout" />
                </ListItemButton>
              </ListItem>
            </>
          )}
        </List>
      </Drawer>
    </>
  );
};

export default Header;
