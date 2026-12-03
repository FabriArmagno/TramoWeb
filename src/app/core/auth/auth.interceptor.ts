import { HttpInterceptorFn } from '@angular/common/http';
import { environment } from '../../../environments/environment';

/**
 * El backend manda el JWT en una cookie httpOnly ("token"): el front nunca lo ve.
 * Con `withCredentials` el navegador guarda esa cookie al loguearse y la manda en
 * cada request a la API, aunque el front y la API estén en puertos distintos.
 * Solo se activa para la API propia: nunca se mandan credenciales a otros dominios.
 *
 * Corre después de `apiUrlInterceptor`, así que la URL ya es completa.
 */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const base = environment.apiUrl.replace(/\/+$/, '');
  const esApiPropia = req.url === base || req.url.startsWith(`${base}/`);

  if (!esApiPropia) {
    return next(req);
  }

  return next(req.clone({ withCredentials: true }));
};
