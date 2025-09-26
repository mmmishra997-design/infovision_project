import { Product } from '../../types';

export const FETCH_PRODUCTS_REQUEST = 'FETCH_PRODUCTS_REQUEST';
export const FETCH_PRODUCTS_SUCCESS = 'FETCH_PRODUCTS_SUCCESS';
export const FETCH_PRODUCTS_FAILURE = 'FETCH_PRODUCTS_FAILURE';

export const FETCH_PRODUCT_BY_ID_REQUEST = 'FETCH_PRODUCT_BY_ID_REQUEST';
export const FETCH_PRODUCT_BY_ID_SUCCESS = 'FETCH_PRODUCT_BY_ID_SUCCESS';
export const FETCH_PRODUCT_BY_ID_FAILURE = 'FETCH_PRODUCT_BY_ID_FAILURE';

export const CREATE_PRODUCT_REQUEST = 'CREATE_PRODUCT_REQUEST';
export const CREATE_PRODUCT_SUCCESS = 'CREATE_PRODUCT_SUCCESS';
export const CREATE_PRODUCT_FAILURE = 'CREATE_PRODUCT_FAILURE';

export interface ProductsState {
  loading: boolean;
  list: Product[];
  error?: string | null;
  selected?: Product | null;
}

interface FetchRequestAction { type: typeof FETCH_PRODUCTS_REQUEST }
interface FetchSuccessAction { type: typeof FETCH_PRODUCTS_SUCCESS; payload: Product[] }
interface FetchFailureAction { type: typeof FETCH_PRODUCTS_FAILURE; payload: string }

interface FetchByIdRequest { type: typeof FETCH_PRODUCT_BY_ID_REQUEST }
interface FetchByIdSuccess { type: typeof FETCH_PRODUCT_BY_ID_SUCCESS; payload: Product }
interface FetchByIdFailure { type: typeof FETCH_PRODUCT_BY_ID_FAILURE; payload: string }

interface CreateProductRequest { type: typeof CREATE_PRODUCT_REQUEST }
interface CreateProductSuccess { type: typeof CREATE_PRODUCT_SUCCESS; payload: Product }
interface CreateProductFailure { type: typeof CREATE_PRODUCT_FAILURE; payload: string }

export type ProductsActionTypes =
  | FetchRequestAction
  | FetchSuccessAction
  | FetchFailureAction
  | FetchByIdRequest
  | FetchByIdSuccess
  | FetchByIdFailure
  | CreateProductRequest
  | CreateProductSuccess
  | CreateProductFailure;
