import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterModule],
  template: `
    <!-- Fondo general -->
<div class="bg-pink-50 min-h-screen">

  <!-- HERO -->
  <section class="max-w-6xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-10 items-center">
    <div>
      <p class="text-sm font-semibold text-purple-500 tracking-wide mb-2">
        ADOPCAT · CHICLAYO
      </p>
      <h1 class="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight mb-4">
        Somos la voz<br />
        de los gatos
      </h1>
      <p class="text-slate-600 mb-6">
        Dales un hogar amoroso para siempre. Explora nuestros gatos adoptables,
        agenda una visita y empieza tu proceso de adopción hoy mismo.
      </p>

      <div class="flex flex-wrap gap-3 mb-6">
        <a routerLink="/cats"
           class="px-6 py-3 rounded-full bg-purple-600 text-white font-semibold shadow-md hover:bg-purple-700 transition">
          Ver gatos
        </a>

        <a routerLink="/auth/register"
           class="px-6 py-3 rounded-full border border-purple-400 text-purple-700 font-semibold bg-white hover:bg-purple-50 transition">
          Quiero adoptar
        </a>
      </div>

      <!-- Stats -->
      <div class="flex gap-8 text-sm">
        <div>
          <p class="text-2xl font-bold text-slate-900">+50</p>
          <p class="text-slate-500">Gatos dados en adopción</p>
        </div>
        <div>
          <p class="text-2xl font-bold text-slate-900">+30</p>
          <p class="text-slate-500">Familias felices</p>
        </div>
        <div>
          <p class="text-2xl font-bold text-slate-900">100%</p>
          <p class="text-slate-500">Proceso responsable</p>
        </div>
      </div>
    </div>

    <!-- Tarjetas de imagen -->
    <div class="relative flex justify-center">
      <div class="w-64 h-80 bg-white rounded-3xl shadow-xl overflow-hidden transform translate-x-4">
        <img
          src="https://images.pexels.com/photos/1276553/pexels-photo-1276553.jpeg"
          alt="Gato naranja"
          class="w-full h-full object-cover"
        />
      </div>

      <div class="w-64 h-80 bg-white rounded-3xl shadow-xl overflow-hidden absolute top-10 -left-10 hidden md:block">
        <img
          src="https://images.pexels.com/photos/45201/kitty-cat-kitten-pet-45201.jpeg"
          alt="Gato gris"
          class="w-full h-full object-cover"
        />
      </div>
    </div>
  </section>

  <!-- CÓMO FUNCIONA -->
  <section class="bg-white/70">
    <div class="max-w-6xl mx-auto px-4 py-12">
      <h2 class="text-2xl md:text-3xl font-bold text-slate-900 mb-6">
        ¿Cómo funciona Adopcat?
      </h2>

      <div class="grid md:grid-cols-3 gap-6">
        <div class="bg-white rounded-2xl shadow-sm p-5">
          <span class="inline-flex w-10 h-10 items-center justify-center rounded-full bg-purple-100 text-purple-700 font-semibold mb-3">
            1
          </span>
          <h3 class="font-semibold mb-2">Explora a los gatos</h3>
          <p class="text-sm text-slate-600">
            Revisa las fichas de cada gato: edad, personalidad, historia y necesidades especiales.
          </p>
        </div>

        <div class="bg-white rounded-2xl shadow-sm p-5">
          <span class="inline-flex w-10 h-10 items-center justify-center rounded-full bg-purple-100 text-purple-700 font-semibold mb-3">
            2
          </span>
          <h3 class="font-semibold mb-2">Agenda una visita</h3>
          <p class="text-sm text-slate-600">
            Agenda una cita para conocer al gatito en el refugio y resolver todas tus dudas.
          </p>
        </div>

        <div class="bg-white rounded-2xl shadow-sm p-5">
          <span class="inline-flex w-10 h-10 items-center justify-center rounded-full bg-purple-100 text-purple-700 font-semibold mb-3">
            3
          </span>
          <h3 class="font-semibold mb-2">Completa la adopción</h3>
          <p class="text-sm text-slate-600">
            Si todo va bien, firmamos el acuerdo de adopción y hacemos seguimiento por WhatsApp.
          </p>
        </div>
      </div>
    </div>
  </section>

  <!-- GATOS DESTACADOS (dummy) -->
  <section class="max-w-6xl mx-auto px-4 py-12">
    <div class="flex items-center justify-between mb-5">
      <h2 class="text-2xl font-bold text-slate-900">Gatos destacados</h2>
      <a routerLink="/cats" class="text-sm text-purple-600 hover:underline">
        Ver todos →
      </a>
    </div>

    <div class="grid md:grid-cols-3 gap-6">
      <div class="bg-white rounded-2xl shadow-sm overflow-hidden">
        <img
          src="https://images.pexels.com/photos/617278/pexels-photo-617278.jpeg"
          alt="Gato 1"
          class="w-full h-48 object-cover"
        />
        <div class="p-4">
          <h3 class="font-semibold mb-1">Michi</h3>
          <p class="text-xs text-slate-500 mb-2">2 años · Tranquilo y cariñoso</p>
          <p class="text-sm text-slate-600 mb-3">
            Ideal para departamentos. Se adapta muy bien a espacios pequeños.
          </p>
          <a routerLink="/cats" class="text-sm text-purple-600 font-semibold">
            Ver más
          </a>
        </div>
      </div>

      <div class="bg-white rounded-2xl shadow-sm overflow-hidden">
        <img
          src="https://images.pexels.com/photos/984619/pexels-photo-984619.jpeg"
          alt="Gato 2"
          class="w-full h-48 object-cover"
        />
        <div class="p-4">
          <h3 class="font-semibold mb-1">Luna</h3>
          <p class="text-xs text-slate-500 mb-2">1 año · Muy juguetona</p>
          <p class="text-sm text-slate-600 mb-3">
            Perfecta para familias con niños que quieran una compañera activa.
          </p>
          <a routerLink="/cats" class="text-sm text-purple-600 font-semibold">
            Ver más
          </a>
        </div>
      </div>

      <div class="bg-white rounded-2xl shadow-sm overflow-hidden">
        <img
          src="https://images.pexels.com/photos/326875/pexels-photo-326875.jpeg"
          alt="Gato 3"
          class="w-full h-48 object-cover"
        />
        <div class="p-4">
          <h3 class="font-semibold mb-1">Tom</h3>
          <p class="text-xs text-slate-500 mb-2">3 años · Súper sociable</p>
          <p class="text-sm text-slate-600 mb-3">
            Le encantan las visitas y convivir con otros gatos.
          </p>
          <a routerLink="/cats" class="text-sm text-purple-600 font-semibold">
            Ver más
          </a>
        </div>
      </div>
    </div>
  </section>

  <!-- POR QUÉ ADOPCAT -->
  <section class="bg-white/70">
    <div class="max-w-6xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-8 items-center">
      <div>
        <h2 class="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
          ¿Por qué adoptar con Adopcat?
        </h2>
        <p class="text-slate-600 mb-4">
          Somos un centro de adopción responsable en Chiclayo. Cada gato pasa por
          un proceso de valoración veterinaria y socialización antes de ir a su nuevo hogar.
        </p>
        <ul class="space-y-2 text-sm text-slate-700">
          <li>• Seguimiento por WhatsApp después de la adopción.</li>
          <li>• Contrato de adopción claro y sencillo.</li>
          <li>• Asesoría sobre alimentación, vacunas y cuidados básicos.</li>
          <li>• Apoyo en caso de problemas de adaptación.</li>
        </ul>
      </div>

      <div class="bg-purple-50 border border-purple-100 rounded-2xl p-5">
        <h3 class="font-semibold text-purple-800 mb-2">¿No puedes adoptar?</h3>
        <p class="text-sm text-purple-900 mb-3">
          También puedes ayudarnos con donaciones de comida, arena sanitaria
          o aportes económicos para cubrir gastos veterinarios.
        </p>
        <a routerLink="/donaciones"
           class="inline-flex px-5 py-2 rounded-full bg-purple-600 text-white text-sm font-semibold hover:bg-purple-700">
          Ver opciones de donación
        </a>
      </div>
    </div>
  </section>

  <!-- CTA FINAL -->
  <section class="max-w-6xl mx-auto px-4 py-12">
    <div class="bg-gradient-to-r from-purple-600 to-fuchsia-500 text-white rounded-3xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
      <div>
        <h2 class="text-2xl md:text-3xl font-bold mb-2">
          ¿Listo para encontrar a tu nuevo mejor amigo?
        </h2>
        <p class="text-sm md:text-base text-purple-100">
          Crea tu cuenta, agenda una visita y conoce a los gatos que esperan por ti en Adopcat Chiclayo.
        </p>
      </div>
      <div class="flex gap-3">
        <a routerLink="/auth/register"
           class="px-5 py-3 rounded-full bg-white text-purple-700 font-semibold">
          Crear cuenta
        </a>
        <a routerLink="/cats"
           class="px-5 py-3 rounded-full border border-white/70 font-semibold">
          Ver gatos disponibles
        </a>
      </div>
    </div>
  </section>

</div>

  `,
})
export class HomeComponent {}
