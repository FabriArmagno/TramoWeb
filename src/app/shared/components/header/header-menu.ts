import { Route, Routes } from '@angular/router';
import { Rol } from '../../../features/auth/service/auth-service';

export interface ItemMenu {
  etiqueta: string;
  ruta: string;
}

/**
 * Navegación principal de cada rol.
 * Los ítems cuya ruta todavía no existe en app.routes.ts no se muestran
 * (ver `itemsConRuta`): aparecen solos el día que se agrega la ruta.
 */
export const MENU_POR_ROL: Record<Rol, ItemMenu[]> = {
  SUPER_ADMIN: [{ etiqueta: 'Talleres', ruta: '/superadmin/talleres' }],
  ADMIN: [
    { etiqueta: 'Tablero', ruta: '/admin/home' },
    { etiqueta: 'Siniestros', ruta: '/admin/siniestros' },
    { etiqueta: 'Productores', ruta: '/admin/productores' },
    { etiqueta: 'Compañías', ruta: '/admin/companias' },
    { etiqueta: 'Proveedores', ruta: '/admin/proveedores' },
    { etiqueta: 'Empleados', ruta: '/admin/empleados' },
  ],
  EMPLEADO: [
    { etiqueta: 'Tablero', ruta: '/empleado/home' },
    { etiqueta: 'Siniestros', ruta: '/empleado/siniestros' },
  ],
  PRODUCTOR: [{ etiqueta: 'Mis siniestros', ruta: '/productor/siniestros' }],
};

/** El rol en palabras, para el menú de cuenta. */
export const ROL_EN_PALABRAS: Record<Rol, string> = {
  SUPER_ADMIN: 'Super admin',
  ADMIN: 'Administrador',
  EMPLEADO: 'Empleado',
  PRODUCTOR: 'Productor',
};

/** Deja solo los ítems cuya ruta existe en la configuración del router. */
export function itemsConRuta(items: ItemMenu[], config: Routes): ItemMenu[] {
  return items.filter((item) => existeRuta(config, item.ruta));
}

/**
 * Indica si una URL (sin parámetros de consulta) llega a una pantalla de la configuración.
 * - Las rutas sin path (`''`) con hijos agrupan: se baja a los hijos sin consumir segmentos.
 * - `:param` acepta cualquier segmento.
 * - El comodín `**` no cuenta: si no, todo "existiría".
 * - Con `loadChildren` no se pueden ver los hijos antes de cargarlos: se asume que existe.
 */
export function existeRuta(config: Routes, url: string): boolean {
  return coincide(config, url.split('/').filter(Boolean));
}

function coincide(rutas: Routes, segmentos: string[]): boolean {
  return rutas.some((ruta) => coincideRuta(ruta, segmentos));
}

function coincideRuta(ruta: Route, segmentos: string[]): boolean {
  if (ruta.path === undefined || ruta.path === '**') {
    return false;
  }

  const propios = ruta.path.split('/').filter(Boolean);
  if (propios.length > segmentos.length) {
    return false;
  }
  if (!propios.every((parte, i) => parte.startsWith(':') || parte === segmentos[i])) {
    return false;
  }

  const resto = segmentos.slice(propios.length);
  const tienePantalla =
    !!ruta.component || !!ruta.loadComponent || ruta.redirectTo !== undefined;

  if (ruta.children && coincide(ruta.children, resto)) {
    return true;
  }
  if (ruta.loadChildren) {
    return true;
  }
  return resto.length === 0 && tienePantalla;
}
