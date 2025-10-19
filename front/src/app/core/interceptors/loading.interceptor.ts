import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpResponse,
} from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap, finalize } from 'rxjs/operators';

@Injectable()
export class LoadingInterceptor implements HttpInterceptor {
  private activeRequests = 0;

  constructor() {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    // Incrementar el contador de peticiones activas
    if (this.activeRequests === 0) {
      this.showLoader();
    }
    this.activeRequests++;

    return next.handle(request).pipe(
      tap((event: HttpEvent<any>) => {
        if (event instanceof HttpResponse) {
          // La petición se completó exitosamente
        }
      }),
      finalize(() => {
        // Decrementar el contador de peticiones activas
        this.activeRequests--;
        if (this.activeRequests === 0) {
          this.hideLoader();
        }
      })
    );
  }

  private showLoader(): void {
    // TODO: Implementar la lógica para mostrar el loader global
    // Puede ser un servicio de LoadingService que maneje un spinner global
    // o emitir un evento que actualice el estado del loader
    console.log('Loading started');
  }

  private hideLoader(): void {
    // TODO: Implementar la lógica para ocultar el loader global
    console.log('Loading finished');
  }
}
