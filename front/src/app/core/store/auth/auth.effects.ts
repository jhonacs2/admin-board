import {Injectable} from '@angular/core';
import {Router} from '@angular/router';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {of} from 'rxjs';
import {catchError, exhaustMap, map, tap} from 'rxjs/operators';
import {TokenService} from '../../services/token.service';
import * as AuthActions from './auth.actions';
import {AuthService} from "../../../features/auth/services/auth.service";

@Injectable()
export class AuthEffects {
  constructor(private actions$: Actions,
              private authService: AuthService,
              private tokenService: TokenService,
              private router: Router) {
  }

  login$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.login),
      exhaustMap((action) =>
        this.authService.login(action.credentials).pipe(
          map((response) => {
            this.tokenService.setRefreshToken(response.refreshToken);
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
      this.actions$.pipe(
        ofType(AuthActions.loginSuccess),
        tap(() => {
          this.router.navigate(['/dashboard']);
        })
      ),
    {dispatch: false}
  );

  register$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.register),
      exhaustMap((action) =>
        this.authService.register(action.data).pipe(
          map((response) => {
            this.tokenService.setRefreshToken(response.refreshToken);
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
      this.actions$.pipe(
        ofType(AuthActions.registerSuccess),
        tap(() => {
          this.router.navigate(['/dashboard']);
        })
      ),
    {dispatch: false}
  );

  logout$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.logout),
      exhaustMap(() =>
        this.authService.logout().pipe(
          map(() => {
            this.tokenService.clearTokens();
            return AuthActions.logoutSuccess();
          }),
          catchError(() => {
            this.tokenService.clearTokens();
            return of(AuthActions.logoutSuccess());
          })
        )
      )
    )
  );

  logoutSuccess$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(AuthActions.logoutSuccess),
        tap(() => {
          this.router.navigate(['/auth/login']);
        })
      ),
    {dispatch: false}
  );

  refreshToken$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.refreshToken),
      exhaustMap(() => {
        const refreshToken = this.tokenService.getRefreshToken();
        if (!refreshToken) {
          return of(
            AuthActions.refreshTokenFailure({error: 'No refresh token found'})
          );
        }

        return this.authService.refreshToken(refreshToken).pipe(
          map((response) => {
            return AuthActions.refreshTokenSuccess({
              accessToken: response.data.accessToken,
            });
          }),
          catchError((error) =>
            of(
              AuthActions.refreshTokenFailure({
                error: error.error?.message || 'Token refresh failed',
              })
            )
          )
        );
      })
    )
  );

  refreshTokenFailure$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(AuthActions.refreshTokenFailure),
        tap(() => {
          this.tokenService.clearTokens();
          this.router.navigate(['/auth/login']);
        })
      ),
    {dispatch: false}
  );

  // loadUserFromToken$ = createEffect(() =>
  //   this.actions$.pipe(
  //     ofType(AuthActions.loadUserFromToken),
  //     exhaustMap(() => {
  //       const refreshToken = this.tokenService.getRefreshToken();
  //       if (!refreshToken) {
  //         return of(AuthActions.loadUserFromTokenFailure());
  //       }
  //
  //       // Primero refrescar el token para obtener uno nuevo
  //       return this.authService.refreshToken(refreshToken).pipe(
  //         exhaustMap((response) => {
  //           // Obtener el perfil del usuario con el nuevo access token
  //           return this.authService.getProfile(response.data.accessToken).pipe(
  //             map((user) =>
  //               AuthActions.loadUserFromTokenSuccess({
  //                 user,
  //                 accessToken: response.data.accessToken,
  //               })
  //             ),
  //             catchError(() => of(AuthActions.loadUserFromTokenFailure()))
  //           );
  //         }),
  //         catchError(() => of(AuthActions.loadUserFromTokenFailure()))
  //       );
  //     })
  //   )
  // );
}
