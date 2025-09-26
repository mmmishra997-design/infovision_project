
import { AuthState } from './types';
import { AnyAction } from 'redux';

const initialState: AuthState = {
  user: null,
  token: null,
  loading: false,
  error: null,
};

export const authReducer = (state = initialState, action: AnyAction): AuthState => {
  switch (action.type) {
    case 'LOGIN_PENDING':
      return { ...state, loading: true, error: null };
    case 'LOGIN_SUCCESS':
      return {
        ...state,
        loading: false,
        user: action.payload.user,
        token: action.payload.token,
      };
    case 'LOGIN_ERROR':
      return { ...state, loading: false, error: 'Login failed' };
    case 'LOGOUT':
      return { ...state, user: null, token: null, error: null };
    default:
      return state;
  }
};
