import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { LucideLogOut } from '@lucide/angular';
import { AuthService } from '../../../features/auth/service/auth-service';

/** Marco de las pantallas con sesión: barra superior + contenido. */
@Component({
  selector: 'app-shell',
  imports: [RouterOutlet, RouterLink, LucideLogOut],
  templateUrl: './shell.html',
  styleUrl: './shell.css',
})
export class Shell {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly usuario = this.auth.usuario;
  protected readonly saliendo = signal(false);

  protected salir(): void {
    this.saliendo.set(true);
    this.auth.logout().subscribe(() => {
      this.saliendo.set(false);
      this.router.navigate(['/login']);
    });
  }
}
