import { HttpRequest, HttpHandlerFn, HttpEvent } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export function authInterceptor(req: HttpRequest<unknown>, next: HttpHandlerFn): Observable<HttpEvent<unknown>> {
  // Get token from localStorage
  const token = localStorage.getItem('authToken');
  let authReq = req;

  // Prepend apiUrl if the request URL is relative (optional, uncomment if needed)
  // if (!req.url.startsWith('http')) {
  //   authReq = authReq.clone({
  //     url: `${environment.apiUrl}${req.url}`
  //   });
  // }

  // Add Authorization header if token exists
  if (token) {
    authReq = authReq.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  return next(authReq);
}
