import { combineReducers, createStore, applyMiddleware, compose } from 'redux';
import {thunk} from 'redux-thunk';
import { productsReducer } from './products/reducers';
import { cartReducer } from './cart/reducers';
import { authReducer } from './auth/reducer';
import { ProductsState } from './products/types';
import { CartState } from './cart/types';
import { AuthState } from './auth/types';

const rootReducer = combineReducers({
  products: productsReducer as (state: ProductsState | undefined, action: any) => ProductsState,
  cart: cartReducer as (state: CartState | undefined, action: any) => CartState,
  auth: authReducer as (state: AuthState | undefined, action: any) => AuthState,
});

export type AppState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;

const composeEnhancers = (window as any).__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

const loadState = (): Partial<AppState> | undefined => {
  try {
    const serialized = localStorage.getItem('appState');
    if (!serialized) return undefined;
    return JSON.parse(serialized) as Partial<AppState>;
  } catch {
    return undefined;
  }
};

const saveState = (state: Partial<AppState>) => {
  try {
    localStorage.setItem('appState', JSON.stringify(state));
  } catch {}
};

const persisted: Partial<AppState> = loadState() || {};

export const store = createStore(
  rootReducer,
  persisted,
  composeEnhancers(applyMiddleware(thunk))
);

store.subscribe(() => {
  const state = store.getState();
  saveState({
    cart: state.cart,
    auth: state.auth, 
  });
});
