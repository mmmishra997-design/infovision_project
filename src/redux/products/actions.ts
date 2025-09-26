import { Dispatch } from 'redux';
import { Product } from '../../types';
import api from '../../api/api';
import {
  FETCH_PRODUCTS_REQUEST,
  FETCH_PRODUCTS_SUCCESS,
  FETCH_PRODUCTS_FAILURE,
  FETCH_PRODUCT_BY_ID_REQUEST,
  FETCH_PRODUCT_BY_ID_SUCCESS,
  FETCH_PRODUCT_BY_ID_FAILURE,
  CREATE_PRODUCT_REQUEST,
  CREATE_PRODUCT_SUCCESS,
  CREATE_PRODUCT_FAILURE,
  ProductsActionTypes,
} from './types';

export const fetchProducts = () => async (dispatch: Dispatch<ProductsActionTypes>) => {
  dispatch({ type: FETCH_PRODUCTS_REQUEST });
  try {
    const res = await api.get<Product[]>('/products');
    dispatch({ type: FETCH_PRODUCTS_SUCCESS, payload: res.data });
  } catch (err: any) {
    dispatch({ type: FETCH_PRODUCTS_FAILURE, payload: err.message || 'Failed to load' });
  }
};


export const fetchProductById = (id: number) => async (dispatch: Dispatch<ProductsActionTypes>) => {
  dispatch({ type: FETCH_PRODUCT_BY_ID_REQUEST });
  try {
    const res = await api.get<Product>(`/products/${id}`);
    dispatch({ type: FETCH_PRODUCT_BY_ID_SUCCESS, payload: res.data });
  } catch (err: any) {
    dispatch({ type: FETCH_PRODUCT_BY_ID_FAILURE, payload: err.message || 'Failed to load product' });
  }
};

export const createProduct = (product: Product) => async (dispatch: Dispatch<ProductsActionTypes>) => {
  dispatch({ type: CREATE_PRODUCT_REQUEST });
  try {
    const res = await api.post<Product>('/products', product);
    dispatch({ type: CREATE_PRODUCT_SUCCESS, payload: res.data });
  } catch (err: any) {
    dispatch({ type: CREATE_PRODUCT_FAILURE, payload: err.message || 'Failed to create product' });
  }
};
