import { Component } from '@angular/core';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  template: `
    <div class="p-6 max-w-sm mx-auto bg-white shadow-lg rounded-xl mt-10">
      <h2 class="text-2xl font-bold mb-4">Iniciar sesión</h2>

      <form (ngSubmit)="login()">
        <input class="border p-2 w-full mb-3" placeholder="Email" [(ngModel)]="email" name="email">
        <input class="border p-2 w-full mb-3" type="password" placeholder="Contraseña" [(ngModel)]="password" name="password">

        <button class="bg-purple-600 text-white py-2 px-4 rounded w-full hover:bg-purple-700">
          Entrar
        </button>
      </form>

      <p class="text-sm mt-3 text-center">
        ¿No tienes cuenta? <a class="text-purple-600" routerLink="/auth/register">Regístrate</a>
      </p>
    </div>
  `,
})
export class LoginComponent {
  email = '';
  password = '';

  constructor(private auth: AuthService, private router: Router) {}

 login() {
  this.auth.login(this.email, this.password).subscribe({
  next: () => this.router.navigate(['/']),
  error: () => alert('Error al iniciar sesión'),
});

}
}