import {Injectable} from '@angular/core';
import {Router} from '@angular/router';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {of} from 'rxjs';
import {catchError, exhaustMap, map, tap} from 'rxjs/operators';
import {TokenService} from '../../services/token.service';
import * as AuthActions from './auth.actions';
import {AuthService} from "../../../features/auth/services/auth.service";
import {UsersService} from "../../services/users.service";

@Injectable()
export class AuthEffects {
  constructor(private _tokenService: TokenService,
              private _usersService: UsersService,
              private _authService: AuthService,
              private _actions: Actions,
              private _router: Router) {
  }

  login$ = createEffect(() =>
    this._actions.pipe(
      ofType(AuthActions.login),
      exhaustMap((action) =>
        this._authService.login(action.credentials).pipe(
          map((response) => {
            this._tokenService.setRefreshToken(response.refreshToken);
            return AuthActions.loginSuccess({response});
          }),
          catchError((error) =>
            of(
              AuthActions.loginFailure({
                error: error.error?.message || 'Login failed',
              })
            )
          )
        )
      )
    )
  );

  loginSuccess$ = createEffect(
    () =>
      this._actions.pipe(
        ofType(AuthActions.loginSuccess),
        tap(() => {
          this._router.navigate(['/dashboard']);
        })
      ),
    {dispatch: false}
  );

  register$ = createEffect(() =>
    this._actions.pipe(
      ofType(AuthActions.register),
      exhaustMap((action) =>
        this._authService.register(action.data).pipe(
          map((response) => {
            this._tokenService.setRefreshToken(response.refreshToken);
            return AuthActions.registerSuccess({response});
          }),
          catchError((error) =>
            of(
              AuthActions.registerFailure({
                error: error.error?.message || 'Registration failed',
              })
            )
          )
        )
      )
    )
  );

  registerSuccess$ = createEffect(
    () =>
      this._actions.pipe(
        ofType(AuthActions.registerSuccess),
        tap(() => {
          this._router.navigate(['/dashboard']);
        })
      ),
    {dispatch: false}
  );

  logout$ = createEffect(() =>
    this._actions.pipe(
      ofType(AuthActions.logout),
      exhaustMap(() =>
        this._authService.logout().pipe(
          map(() => {
            this._tokenService.clearTokens();
            return AuthActions.logoutSuccess();
          }),
          catchError(() => {
            this._tokenService.clearTokens();
            return of(AuthActions.logoutSuccess());
          })
        )
      )
    )
  );

  logoutSuccess$ = createEffect(
    () =>
      this._actions.pipe(
        ofType(AuthActions.logoutSuccess),
        tap(() => {
          this._router.navigate(['/auth/login']);
        })
      ),
    {dispatch: false}
  );

  loadUserFromToken$ = createEffect(() =>
    this._actions.pipe(
      ofType(AuthActions.loadUserFromToken, AuthActions.refreshToken),
      exhaustMap(() => {
        const refreshToken = this._tokenService.getRefreshToken();
        console.log('Refresh token:', refreshToken);
        if (!refreshToken) {
          return of(AuthActions.loadUserFromTokenFailure());
        }

        return this._authService.refreshToken(refreshToken).pipe(
          exhaustMap((response) => {
            return this._usersService.getProfile(response.data.accessToken).pipe(
              map((user) =>
                AuthActions.loadUserFromTokenSuccess({
                  user,
                  accessToken: response.data.accessToken,
                })
              ),
              catchError(() => of(AuthActions.loadUserFromTokenFailure()))
            );
          }),
          catchError(() => of(AuthActions.loadUserFromTokenFailure()))
        );
      })
    )
  );

  loadUserFromTokenFailure$ = createEffect(
    () =>
      this._actions.pipe(
        ofType(AuthActions.loadUserFromTokenFailure, AuthActions.refreshTokenFailure),
        tap(() => {
          this._tokenService.clearTokens();
          this._router.navigate(['/auth/login']);
        })
      ),
    {dispatch: false}
  );
}
