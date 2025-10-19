import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpErrorResponse,
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {
  constructor() {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    return next.handle(request).pipe(
      catchError((error: HttpErrorResponse) => {
        let errorMessage = 'An error occurred';

        if (error.error instanceof ErrorEvent) {
          // Error del lado del cliente
          errorMessage = `Client Error: ${error.error.message}`;
        } else {
          // Error del lado del servidor
          if (error.status === 0) {
            errorMessage = 'No connection to server. Please check your internet connection.';
          } else if (error.status === 400) {
            errorMessage = error.error?.message || 'Bad Request';
          } else if (error.status === 401) {
            errorMessage = 'Unauthorized. Please login again.';
          } else if (error.status === 403) {
            errorMessage = 'Forbidden. You do not have permission to access this resource.';
          } else if (error.status === 404) {
            errorMessage = 'Resource not found.';
          } else if (error.status === 409) {
            errorMessage = error.error?.message || 'Conflict occurred.';
          } else if (error.status >= 500) {
            errorMessage = 'Server error. Please try again later.';
          } else {
            errorMessage = error.error?.message || `Error: ${error.status}`;
          }
        }

        console.error('HTTP Error:', {
          status: error.status,
          message: errorMessage,
          url: request.url,
          error: error.error,
        });

        return throwError({ ...error, friendlyMessage: errorMessage });
      })
    );
  }
}
