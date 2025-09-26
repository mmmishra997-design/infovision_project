import {
  ProductsState,
  ProductsActionTypes,
  FETCH_PRODUCTS_REQUEST,
  FETCH_PRODUCTS_SUCCESS,
  FETCH_PRODUCTS_FAILURE,
  FETCH_PRODUCT_BY_ID_REQUEST,
  FETCH_PRODUCT_BY_ID_SUCCESS,
  FETCH_PRODUCT_BY_ID_FAILURE,
  CREATE_PRODUCT_REQUEST,
  CREATE_PRODUCT_SUCCESS,
  CREATE_PRODUCT_FAILURE,
} from './types';

const initialState: ProductsState = {
  loading: false,
  list: [],
  error: null,
  selected: null,
};

export const productsReducer = (state: ProductsState = initialState, action: ProductsActionTypes): ProductsState => {
  switch (action.type) {
    case FETCH_PRODUCTS_REQUEST:
    case FETCH_PRODUCT_BY_ID_REQUEST:
    case CREATE_PRODUCT_REQUEST:
      return { ...state, loading: true, error: null };

    case FETCH_PRODUCTS_SUCCESS:
      return { ...state, loading: false, list: action.payload };

    case FETCH_PRODUCT_BY_ID_SUCCESS:
      return { ...state, loading: false, selected: action.payload };

    case CREATE_PRODUCT_SUCCESS:
      return { ...state, loading: false, list: [...state.list, action.payload] };

    case FETCH_PRODUCTS_FAILURE:
    case FETCH_PRODUCT_BY_ID_FAILURE:
    case CREATE_PRODUCT_FAILURE:
      return { ...state, loading: false, error: action.payload };

    default:
      return state;
  }
};
