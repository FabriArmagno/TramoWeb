import { Component, signal, WritableSignal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router, Routes } from '@angular/router';
import { of } from 'rxjs';
import { AuthService, Rol, UsuarioLogueado } from '../../../features/auth/service/auth-service';
import { Header, iniciales } from './header';
import { existeRuta, itemsConRuta, MENU_POR_ROL } from './header-menu';

@Component({ template: '' })
class Pantalla {}

/** Como en la app real: algunas rutas del menú existen y otras todavía no. */
const RUTAS: Routes = [
  { path: 'login', component: Pantalla },
  {
    path: '',
    children: [
      {
        path: 'superadmin',
        children: [
          { path: '', pathMatch: 'full', redirectTo: 'talleres' },
          { path: 'talleres', component: Pantalla },
        ],
      },
      {
        path: 'admin',
        children: [
          { path: 'home', component: Pantalla },
          { path: 'siniestros', component: Pantalla },
          { path: 'siniestros/:id', component: Pantalla },
        ],
      },
      { path: 'productor/siniestros', component: Pantalla },
    ],
  },
  { path: '**', redirectTo: '' },
];

function usuarioCon(rol: Rol): UsuarioLogueado {
  const esSuper = rol === 'SUPER_ADMIN';
  return {
    id: 1,
    nombre: 'Fabricio',
    apellido: 'Armagno',
    email: 'fabri@taller.com.ar',
    rol,
    tallerId: esSuper ? null : 7,
    tallerNombre: esSuper ? null : 'Taller Chapa y Pintura',
    productorId: rol === 'PRODUCTOR' ? 3 : null,
  };
}

describe('Header', () => {
  let usuario: WritableSignal<UsuarioLogueado | null>;
  let logout: ReturnType<typeof vi.fn>;
  let fixture: ComponentFixture<Header>;
  let router: Router;
  let el: HTMLElement;

  async function montar(rol: Rol): Promise<void> {
    usuario = signal<UsuarioLogueado | null>(usuarioCon(rol));
    logout = vi.fn(() => of(undefined));

    TestBed.configureTestingModule({
      imports: [Header],
      providers: [
        provideRouter(RUTAS),
        { provide: AuthService, useValue: { usuario: usuario.asReadonly(), logout } },
      ],
    });

    router = TestBed.inject(Router);
    fixture = TestBed.createComponent(Header);
    el = fixture.nativeElement;
    await estabilizar();
  }

  async function estabilizar(): Promise<void> {
    fixture.detectChanges();
    await fixture.whenStable();
  }

  const etiquetasDelMenu = () =>
    Array.from(el.querySelectorAll('nav a')).map((a) => a.textContent?.trim());
  const link = (etiqueta: string) =>
    Array.from(el.querySelectorAll<HTMLAnchorElement>('nav a')).find(
      (a) => a.textContent?.trim() === etiqueta,
    )!;
  const botonCuenta = () => el.querySelector<HTMLButtonElement>('.boton-cuenta')!;
  const panel = () => el.querySelector<HTMLElement>('#menu-cuenta')!;
  const botonCerrarSesion = () => el.querySelector<HTMLButtonElement>('.cerrar-sesion')!;

  describe('menú según el rol (solo rutas que existen)', () => {
    it('SUPER_ADMIN ve Talleres y la etiqueta "Super admin" en lugar del taller', async () => {
      await montar('SUPER_ADMIN');
      expect(etiquetasDelMenu()).toEqual(['Talleres']);
      expect(el.querySelector('.super-admin')?.textContent?.trim()).toBe('Super admin');
      expect(el.querySelector('.taller')).toBeNull();
    });

    it('ADMIN ve el taller y solo los ítems con ruta', async () => {
      await montar('ADMIN');
      expect(etiquetasDelMenu()).toEqual(['Tablero', 'Siniestros']);
      expect(el.querySelector('.taller')?.textContent?.trim()).toBe('Taller Chapa y Pintura');
      expect(el.querySelector('.super-admin')).toBeNull();
    });

    it('EMPLEADO todavía no tiene rutas: no hay navegación', async () => {
      await montar('EMPLEADO');
      expect(el.querySelector('nav')).toBeNull();
      expect(el.querySelector('.taller')?.textContent?.trim()).toBe('Taller Chapa y Pintura');
    });

    it('PRODUCTOR ve un solo ítem, Mis siniestros', async () => {
      await montar('PRODUCTOR');
      expect(etiquetasDelMenu()).toEqual(['Mis siniestros']);
      expect(el.querySelector('nav')?.classList).toContain('nav-unico');
    });
  });

  it('el link de la ruta actual lleva aria-current="page"', async () => {
    await montar('ADMIN');
    await router.navigateByUrl('/admin/siniestros');
    await estabilizar();

    expect(link('Siniestros').getAttribute('aria-current')).toBe('page');
    expect(link('Siniestros').classList).toContain('activo');
    expect(link('Tablero').hasAttribute('aria-current')).toBe(false);
  });

  describe('menú de cuenta', () => {
    it('el botón tiene aria-label, aria-expanded y aria-controls', async () => {
      await montar('ADMIN');
      const boton = botonCuenta();
      expect(boton.getAttribute('aria-label')).toBe('Tu cuenta: Fabricio Armagno');
      expect(boton.getAttribute('aria-controls')).toBe('menu-cuenta');
      expect(boton.getAttribute('aria-expanded')).toBe('false');
      expect(panel().hidden).toBe(true);

      boton.click();
      await estabilizar();

      expect(boton.getAttribute('aria-expanded')).toBe('true');
      expect(panel().hidden).toBe(false);
      expect(panel().textContent).toContain('fabri@taller.com.ar');
      expect(panel().textContent).toContain('Administrador');
    });

    it('"Cerrar sesión" llama a logout() y navega a /login', async () => {
      await montar('ADMIN');
      botonCuenta().click();
      await estabilizar();

      botonCerrarSesion().click();
      await estabilizar();

      expect(logout).toHaveBeenCalledTimes(1);
      expect(router.url).toBe('/login');
    });

    it('Escape cierra el panel y devuelve el foco al botón', async () => {
      await montar('ADMIN');
      botonCuenta().click();
      await estabilizar();
      botonCerrarSesion().focus();

      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
      await estabilizar();

      expect(panel().hidden).toBe(true);
      expect(document.activeElement).toBe(botonCuenta());
    });

    it('un clic afuera cierra el panel', async () => {
      await montar('ADMIN');
      botonCuenta().click();
      await estabilizar();

      document.body.click();
      await estabilizar();

      expect(panel().hidden).toBe(true);
      expect(document.activeElement).toBe(botonCuenta());
    });

    it('al navegar se cierra el panel', async () => {
      await montar('ADMIN');
      botonCuenta().click();
      await estabilizar();

      await router.navigateByUrl('/admin/home');
      await estabilizar();

      expect(panel().hidden).toBe(true);
    });
  });

  describe('iniciales', () => {
    it('arma la primera letra del nombre y la del apellido, en mayúsculas', () => {
      expect(iniciales('Fabricio', 'Armagno')).toBe('FA');
      expect(iniciales('  ana ', ' pérez')).toBe('AP');
      expect(iniciales('élida', 'ñandú')).toBe('ÉÑ');
      expect(iniciales('Juan', '')).toBe('J');
    });

    it('las muestra en el avatar', async () => {
      await montar('PRODUCTOR');
      expect(el.querySelector('.avatar')?.textContent?.trim()).toBe('FA');
    });
  });

  describe('filtro de rutas', () => {
    it('reconoce rutas anidadas, con parámetros y con redirect, e ignora el comodín **', () => {
      expect(existeRuta(RUTAS, '/admin/home')).toBe(true);
      expect(existeRuta(RUTAS, '/admin/siniestros/42')).toBe(true);
      expect(existeRuta(RUTAS, '/superadmin')).toBe(true);
      expect(existeRuta(RUTAS, '/admin/productores')).toBe(false);
      expect(existeRuta(RUTAS, '/no-existe')).toBe(false);
    });

    it('filtra los ítems del menú contra la configuración', () => {
      expect(itemsConRuta(MENU_POR_ROL.ADMIN, RUTAS).map((i) => i.ruta)).toEqual([
        '/admin/home',
        '/admin/siniestros',
      ]);
    });
  });
});
