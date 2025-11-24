import { Component } from '@angular/core';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, CommonModule],
  template: `
    <div class="p-6 max-w-sm mx-auto bg-white shadow-lg rounded-xl mt-10">
      <h2 class="text-2xl font-bold mb-4">Crear cuenta</h2>

      <form (ngSubmit)="register()">
        <input class="border p-2 w-full mb-3" placeholder="Nombre completo" [(ngModel)]="fullName" name="fullName">
        <input class="border p-2 w-full mb-3" placeholder="Teléfono" [(ngModel)]="phone" name="phone">
        <input class="border p-2 w-full mb-3" placeholder="Email" [(ngModel)]="email" name="email">
        <input class="border p-2 w-full mb-3" type="password" placeholder="Contraseña" [(ngModel)]="password" name="password">

        <button class="bg-purple-600 text-white py-2 px-4 rounded w-full hover:bg-purple-700">
          Registrarme
        </button>
      </form>

      <p class="text-sm mt-3 text-center">
        ¿Ya tienes cuenta? <a class="text-purple-600" routerLink="/auth/login">Inicia sesión</a>
      </p>
    </div>
  `,
})
export class RegisterComponent {
  email = '';
  password = '';
  fullName = '';
  phone = '';

  constructor(private auth: AuthService, private router: Router) {}

  register() {
    this.auth.register(this.email, this.password, this.fullName, this.phone).subscribe({
      next: () => {
        alert('Registro exitoso');
        this.router.navigate(['/auth/login']);
      },
      error: () => alert('Error al registrarse'),
    });
  }
}
