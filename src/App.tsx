import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/common/Layout';
import ErrorBoundary from './components/common/ErrorBoundary';
import { Provider } from 'react-redux';
import { store } from './redux/store';
import { CircularProgress } from '@mui/material';
import Login from './pages/Login';
import PrivateRoute from './components/common/PrivateRoute';
import AdminPage from './pages/AdminPage'; 
import { ToastContainer } from 'react-toastify';



import MensClothingPage from "./pages/MensClothingPage";
import WomensClothingPage from "./pages/WomensClothingPage";
import JeweleryPage from "./pages/JeweleryPage";
import ElectronicsPage from "./pages/ElectronicsPage";


const Home = lazy(() => import('./pages/Home'));
const ProductDetails = lazy(() => import('./pages/ProductDetails'));
const Cart = lazy(() => import('./pages/Cart'));
const Checkout = lazy(() => import('./pages/Checkout'));


const App: React.FC = () => (
  <Provider store={store}>
    <ErrorBoundary>
      <Router>
        <Layout>
          <ToastContainer 
            position="top-right" 
            autoClose={2000} 
            hideProgressBar={false} 
            newestOnTop={false} 
            closeOnClick 
            rtl={false} 
            pauseOnFocusLoss 
            draggable 
            pauseOnHover 
          />
          <Suspense fallback={<CircularProgress />}>
            <Routes>
              <Route path="/" element={<Login />} />
              <Route path="/admin" element={
                <PrivateRoute role="admin">
                  <AdminPage />
                </PrivateRoute>
              } />
              <Route path="/home" element={<Home />} />
              <Route path="/product/:id" element={<ProductDetails />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/mens-clothing" element={<MensClothingPage />} />
              <Route path="/womens-clothing" element={<WomensClothingPage />} />
              <Route path="/jewelery" element={<JeweleryPage />} />
              <Route path="/electronics" element={<ElectronicsPage />} />
            </Routes>
          </Suspense>
        </Layout>
      </Router>
    </ErrorBoundary>
  </Provider>
);

export default App;
