import {Injectable} from '@angular/core';
import {ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot, UrlTree} from '@angular/router';
import {Observable, of, race} from 'rxjs';
import {catchError, map, switchMap, take, timeout} from 'rxjs/operators';
import {TokenService} from '../services/token.service';
import * as AuthActions from '../store/auth/auth.actions';
import {Actions, ofType} from '@ngrx/effects';
import {AuthStateFacade} from "../store/auth/auth-state.facade";

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  constructor(private authStateFacade: AuthStateFacade,
              private tokenService: TokenService,
              private actions$: Actions,
              private router: Router) {
  }

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean | UrlTree> | boolean | UrlTree {
    const refreshTokenExists = this.tokenService.hasRefreshToken();

    if (!refreshTokenExists) {
      return this.router.createUrlTree(['/auth/login'], {
        queryParams: {returnUrl: state.url}
      });
    }

    return this.authStateFacade.selectIsAuth().pipe(
      take(1),
      switchMap(isAuthenticated => {
        if (!isAuthenticated) {
          return this.tryRefreshToken(route, state);
        }

        return this.checkAccess(route);
      })
    );
  }

  private tryRefreshToken(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean | UrlTree> {
    this.authStateFacade.refreshToken()

    return race(
      this.actions$.pipe(
        ofType(AuthActions.refreshTokenSuccess, AuthActions.loadUserFromTokenSuccess),
        take(1),
        switchMap(() => this.checkAccess(route))),

      this.actions$.pipe(
        ofType(AuthActions.refreshTokenFailure),
        take(1),
        map(() => this.router.createUrlTree(['/auth/login'], {
          queryParams: {returnUrl: state.url}
        }))
      )
    ).pipe(
      timeout(8000),
      catchError(() => {
        return of(this.router.createUrlTree(['/auth/login'], {
          queryParams: {returnUrl: state.url}
        }));
      })
    );
  }

  private checkAccess(route: ActivatedRouteSnapshot): Observable<boolean | UrlTree> {
    const requiredRoles = route.data['roles'] as Array<string>;
    if (requiredRoles && requiredRoles.length > 0) {
      return this.checkUserRole(requiredRoles);
    }

    return of(true);
  }

  private checkUserRole(requiredRoles: string[]): Observable<boolean | UrlTree> {
    return this.authStateFacade.selectUser().pipe(
      take(1),
      map(user => {
        if (!user || !requiredRoles.includes(user.role)) {
          return this.router.createUrlTree(['/unauthorized']);
        }
        return true;
      })
    );
  }
}
