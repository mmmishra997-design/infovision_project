import { ADD_TO_CART, REMOVE_FROM_CART, UPDATE_QUANTITY, CLEAR_CART, CartActionTypes } from './types';
import { CartItem } from '../../types';

export const addToCart = (item: CartItem): CartActionTypes => ({
  type: ADD_TO_CART,
  payload: item,
});

export const removeFromCart = (id: number): CartActionTypes => ({
  type: REMOVE_FROM_CART,
  payload: id,
});

export const updateQuantity = (id: number, quantity: number): CartActionTypes => ({
  type: UPDATE_QUANTITY,
  payload: { id, quantity },
});

export const clearCart = (): CartActionTypes => ({
  type: CLEAR_CART,
});
