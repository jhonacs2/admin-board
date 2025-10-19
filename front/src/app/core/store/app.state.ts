import {ActionReducerMap} from '@ngrx/store';
import {AuthState} from './auth/auth.models';
import {authReducer} from './auth/auth.reducer';

/**
 * Estado global de la aplicación
 */
export interface AppState {
  auth: AuthState;
  // Aquí se agregarán más slices de estado en el futuro:
  // users: UsersState;
  // products: ProductsState;
  // categories: CategoriesState;
  // orders: OrdersState;
}

/**
 * Mapa de reducers de la aplicación
 */
export const appReducers: ActionReducerMap<AppState> = {
  auth: authReducer,
  // Aquí se agregarán más reducers en el futuro
};
