import {createAction, props} from '@ngrx/store';
import {LoginRequest, LoginResponse, RegisterRequest, User} from './auth.models';
import {CreateUserDto} from "../../../interfaces/user.model";

export const login = createAction(
  '[Auth] Login',
  props<{ credentials: LoginRequest }>()
);

export const loginSuccess = createAction(
  '[Auth] Login Success',
  props<{ response: LoginResponse }>()
);

export const loginFailure = createAction(
  '[Auth] Login Failure',
  props<{ error: string }>()
);

export const register = createAction(
  '[Auth] Register',
  props<{ data: CreateUserDto }>()
);

export const registerSuccess = createAction(
  '[Auth] Register Success',
  props<{ response: LoginResponse }>()
);

export const registerFailure = createAction(
  '[Auth] Register Failure',
  props<{ error: string }>()
);

export const logout = createAction('[Auth] Logout');

export const logoutSuccess = createAction('[Auth] Logout Success');

export const refreshToken = createAction('[Auth] Refresh Token');

export const refreshTokenSuccess = createAction(
  '[Auth] Refresh Token Success',
  props<{ accessToken: string }>()
);

export const refreshTokenFailure = createAction(
  '[Auth] Refresh Token Failure',
  props<{ error: string }>()
);

export const loadUserFromToken = createAction('[Auth] Load User From Token');

export const loadUserFromTokenSuccess = createAction(
  '[Auth] Load User From Token Success',
  props<{ user: User; accessToken: string }>()
);

export const loadUserFromTokenFailure = createAction(
  '[Auth] Load User From Token Failure'
);

export const clearAuthError = createAction('[Auth] Clear Error');
