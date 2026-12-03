import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import {
  email,
  form,
  FormField,
  maxLength,
  minLength,
  required,
  submit,
  type FieldTree,
} from '@angular/forms/signals';
import { Router, RouterLink } from '@angular/router';
import { LucideArrowLeft, LucideCircleAlert } from '@lucide/angular';
import { firstValueFrom } from 'rxjs';
import { NuevoTaller as NuevoTallerDatos } from '../taller';
import { TalleresApi } from '../talleres-api';

@Component({
  selector: 'app-nuevo-taller',
  imports: [FormField, RouterLink, LucideArrowLeft, LucideCircleAlert],
  templateUrl: './nuevo-taller.html',
  styleUrl: './nuevo-taller.css',
})
export class NuevoTaller {
  private readonly api = inject(TalleresApi);
  private readonly router = inject(Router);

  protected readonly modelo = signal<NuevoTallerDatos>({
    nombre: '',
    admin: { nombre: '', apellido: '', email: '', password: '' },
  });

  protected readonly f = form(this.modelo, (p) => {
    required(p.nombre, { message: 'Ingresá el nombre del taller' });
    maxLength(p.nombre, 120, { message: 'Usá 120 caracteres como máximo' });

    required(p.admin.nombre, { message: 'Ingresá el nombre' });
    maxLength(p.admin.nombre, 80, { message: 'Usá 80 caracteres como máximo' });

    required(p.admin.apellido, { message: 'Ingresá el apellido' });
    maxLength(p.admin.apellido, 80, { message: 'Usá 80 caracteres como máximo' });

    required(p.admin.email, { message: 'Ingresá el email' });
    email(p.admin.email, { message: 'Revisá el formato del email' });
    maxLength(p.admin.email, 160, { message: 'Usá 160 caracteres como máximo' });

    required(p.admin.password, { message: 'Ingresá una contraseña' });
    minLength(p.admin.password, 8, { message: 'Tiene que tener al menos 8 caracteres' });
    maxLength(p.admin.password, 72, { message: 'Usá 72 caracteres como máximo' });
  });

  /** Error que devolvió el backend (ej. "Ya existe un usuario con ese email"). */
  protected readonly errorServidor = signal<string | null>(null);

  /** Primer error del campo, solo si el usuario ya pasó por él o intentó enviar. */
  protected error(campo: FieldTree<string>): string | null {
    const estado = campo();
    if (!estado.touched()) {
      return null;
    }
    return estado.errors()[0]?.message ?? null;
  }

  protected guardar(event: Event): void {
    event.preventDefault();
    this.errorServidor.set(null);

    submit(this.f, async () => {
      const datos = this.modelo();
      try {
        const taller = await firstValueFrom(this.api.crear(datos));
        await this.router.navigate(['/superadmin/talleres'], {
          state: { creado: taller.nombre },
        });
      } catch (err) {
        this.errorServidor.set(this.mensajeDeError(err));
      }
      return undefined;
    });
  }

  private mensajeDeError(err: unknown): string {
    if (err instanceof HttpErrorResponse) {
      if (err.status === 0) {
        return 'No pudimos conectarnos con el servidor. Revisá tu conexión.';
      }
      const mensaje = (err.error as { message?: unknown } | null)?.message;
      if (err.status === 409 && typeof mensaje === 'string') {
        return mensaje;
      }
      if (err.status === 400) {
        return 'Hay datos que el servidor no aceptó. Revisá el formulario.';
      }
    }
    return 'No pudimos crear el taller. Probá de nuevo.';
  }
}
