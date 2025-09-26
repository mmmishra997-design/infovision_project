import { CartState, CartActionTypes, ADD_TO_CART, REMOVE_FROM_CART, UPDATE_QUANTITY, CLEAR_CART } from './types';

const initialState: CartState = { items: [] };

export const cartReducer = (state: CartState = initialState, action: CartActionTypes): CartState => {
  switch (action.type) {
    case ADD_TO_CART:
      const existing = state.items.find(i => i.product.id === action.payload.product.id);
      if (existing) {
        return { ...state, items: state.items.map(i => i.product.id === action.payload.product.id ? { ...i, quantity: i.quantity + action.payload.quantity } : i) };
      }
      return { ...state, items: [...state.items, action.payload] };
    case REMOVE_FROM_CART:
      return { ...state, items: state.items.filter(i => i.product.id !== action.payload) };
    case UPDATE_QUANTITY:
      return { ...state, items: state.items.map(i => i.product.id === action.payload.id ? { ...i, quantity: action.payload.quantity } : i) };
    case CLEAR_CART:
      return { ...state, items: [] };
    default:
      return state;
  }
};
