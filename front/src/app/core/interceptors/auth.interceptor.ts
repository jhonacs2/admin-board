import {Injectable, OnInit} from '@angular/core';
import {HttpErrorResponse, HttpEvent, HttpHandler, HttpInterceptor, HttpRequest,} from '@angular/common/http';
import {BehaviorSubject, Observable, throwError} from 'rxjs';
import {catchError, filter, switchMap, take} from 'rxjs/operators';
import {AuthStateFacade} from "../store/auth/auth-state.facade";

@Injectable()
export class AuthInterceptor implements HttpInterceptor, OnInit {
  private _isRefreshing = false;
  private _refreshTokenSubject: BehaviorSubject<string | null> = new BehaviorSubject<string | null>(null);
  private _accessTokenSubject: BehaviorSubject<string | null> = new BehaviorSubject<string | null>(null);

  constructor(private authStateFacade: AuthStateFacade) {
  }

  ngOnInit(): void {
    this._getAccessToken();
  }

  public intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    if (this.isAuthRoute(request.url)) {
      return next.handle(request);
    }

    let accessToken: string | null = this._accessTokenSubject.value;

    if (accessToken) {
      request = this.addTokenToRequest(request, accessToken);
    }

    return next.handle(request).pipe(
      catchError((error) => {
        if (error instanceof HttpErrorResponse && error.status === 401) {
          return this.handle401Error(request, next);
        }
        return throwError(() => error);
      })
    );
  }

  private _getAccessToken(): void {
    this.authStateFacade.selectAccessToken()
      .subscribe((accessToken) => this._accessTokenSubject.next(accessToken))
  }

  private addTokenToRequest(request: HttpRequest<any>, token: string): HttpRequest<any> {
    return request.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`,
      },
    });
  }

  private handle401Error(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    if (!this._isRefreshing) {
      this._isRefreshing = true;
      this._refreshTokenSubject.next(null);

      this.authStateFacade.refreshToken();

      return this._accessTokenSubject.pipe(
        filter((token) => token !== null),
        take(1),
        switchMap((token) => {
          this._isRefreshing = false;
          this._refreshTokenSubject.next(token);
          return next.handle(this.addTokenToRequest(request, token!));
        }),
        catchError((error) => {
          this._isRefreshing = false;
          this.authStateFacade.logout();
          return throwError(() => error);
        })
      );
    } else {
      return this._refreshTokenSubject.pipe(
        filter((token) => token !== null),
        take(1),
        switchMap((token) => next.handle(this.addTokenToRequest(request, token!)))
      );
    }
  }

  private isAuthRoute(url: string): boolean {
    const authRoutes = ['/auth/login', '/auth/register', '/auth/refresh', '/auth/forgot-password', '/auth/reset-password'];
    return authRoutes.some((route) => url.includes(route));
  }
}
