// src/app/shared/navbar/navbar.component.ts
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterModule],
  template: `
    <nav class="bg-white/80 backdrop-blur border-b border-purple-100">
      <div class="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <!-- Logo -->
        <a routerLink="/" class="flex items-center gap-2">
          <div class="h-8 w-8 rounded-full bg-purple-500 flex items-center justify-center text-white text-lg">
            🐱
          </div>
          <span class="font-semibold text-lg">Adopcat</span>
        </a>

        <!-- Links -->
        <div class="flex items-center gap-4 text-sm">
          <a routerLink="/cats" routerLinkActive="text-purple-600 font-semibold">
            Gatos
          </a>
          <a routerLink="/auth/login" routerLinkActive="text-purple-600 font-semibold">
            Iniciar sesión
          </a>
          <a routerLink="/auth/register"
             class="bg-purple-600 text-white px-4 py-1.5 rounded-full hover:bg-purple-700">
            Registrarme
          </a>
          <a routerLink="/donacion">Donaciones</a>
          <a routerLink="/admin/cats" class="text-sm text-gray-600">
  Admin
</a>

        </div>
      </div>
    </nav>
  `,
})
export class NavbarComponent {}
