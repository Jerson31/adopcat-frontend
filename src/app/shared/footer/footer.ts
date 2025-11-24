import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="bg-slate-900 text-slate-200 mt-10">
      <div class="max-w-6xl mx-auto px-4 py-8 grid md:grid-cols-3 gap-6 text-sm">
        <div>
          <p class="font-semibold text-lg mb-2">Adopcat · Chiclayo</p>
          <p class="text-slate-400">
            Centro de adopción responsable de gatos. Trabajamos para que cada
            michi encuentre un hogar seguro y lleno de amor.
          </p>
        </div>

        <div>
          <p class="font-semibold mb-2">Enlaces</p>
          <ul class="space-y-1 text-slate-300">
            <li><a routerLink="/" class="hover:underline">Inicio</a></li>
            <li><a routerLink="/cats" class="hover:underline">Gatos disponibles</a></li>
            <li><a routerLink="/donaciones" class="hover:underline">Donaciones</a></li>
            <li><a routerLink="/auth/login" class="hover:underline">Iniciar sesión</a></li>
          </ul>
        </div>

        <div>
          <p class="font-semibold mb-2">Contacto</p>
          <p class="text-slate-300">Chiclayo, Perú</p>
          <p class="text-slate-300">Instagram: @adopcat_chiclayo</p>
          <p class="text-slate-300 mb-2">WhatsApp: +51 9XX XXX XXX</p>
          <p class="text-xs text-slate-500">
            © {{ currentYear }} Adopcat. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  `,
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
}
