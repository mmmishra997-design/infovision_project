import { CartItem } from '../../types';


export const ADD_TO_CART = 'ADD_TO_CART';
export const REMOVE_FROM_CART = 'REMOVE_FROM_CART';
export const UPDATE_QUANTITY = 'UPDATE_QUANTITY';
export const CLEAR_CART = 'CLEAR_CART';


export interface CartState {
items: CartItem[];
}


interface Add { type: typeof ADD_TO_CART; payload: CartItem }
interface Remove { type: typeof REMOVE_FROM_CART; payload: number } // product id
interface UpdateQ { type: typeof UPDATE_QUANTITY; payload: { id: number; quantity: number } }
interface Clear { type: typeof CLEAR_CART }


export type CartActionTypes = Add | Remove | UpdateQ | Clear;
