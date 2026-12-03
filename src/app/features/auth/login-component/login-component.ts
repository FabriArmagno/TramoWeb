import { Component, inject, signal } from '@angular/core';
import { email, form, required, FormField } from '@angular/forms/signals';
import { AuthService } from '../service/auth-service';
import { Router } from '@angular/router';
import { createLinkedSignal } from '@angular/core/primitives/signals';

interface LoginModel {
  email: string;
  password: string;
}

@Component({
  imports: [FormField],
  selector: 'app-login-component',
  styleUrl: './login-component.css',
  templateUrl: './login-component.html',
})
export class LoginComponent {
  authService = inject(AuthService);
  router = inject(Router);

  readonly loginModel = signal<LoginModel>({
    email: '',
    password: '',
  });

  readonly loginForm = form(this.loginModel, (path) => {
    required(path.email, { message: 'El email es obligatorio' });
    required(path.password, { message: 'La contraseña es obligatoria' });
  });

  onSubmit(event: Event) {
    event.preventDefault();
    if (this.loginForm().valid()) {
      this.authService
        .login(this.loginForm.email().value(), this.loginForm.password().value())
        .subscribe({
          next: (user) => {
            if (user.rol === 'SUPER_ADMIN') {
              this.router.navigate(['/talleres']);
            } else if (user.rol === 'ADMIN') {
            } else if (user.rol === 'PRODUCTOR') {
            } else if (user.rol === 'EMPLEADO') {
              //IMPLEMENTAR LUEGO
            }
          },
          error: (err) => {
            console.log(err);
          },
        });
    }
  }
}
