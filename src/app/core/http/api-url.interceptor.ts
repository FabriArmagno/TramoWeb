import { HttpInterceptorFn } from '@angular/common/http';
import { environment } from '../../../environments/environment';

const URL_ABSOLUTA = /^https?:\/\//i;

/**
 * Antepone la URL del backend a todo request con ruta relativa.
 * En los services se escribe solo la ruta: `http.get('/productores')`.
 * Las URLs absolutas (http://, https://) pasan sin cambios.
 */
export const apiUrlInterceptor: HttpInterceptorFn = (req, next) => {
  if (URL_ABSOLUTA.test(req.url)) {
    return next(req);
  }

  const base = environment.apiUrl.replace(/\/+$/, '');
  const ruta = req.url.startsWith('/') ? req.url : `/${req.url}`;

  return next(req.clone({ url: `${base}${ruta}` }));
};
