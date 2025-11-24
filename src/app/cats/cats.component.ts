import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CatsService } from '../services/cats.service';
import { Cat } from '../models/cat.model';
import { RouterModule, Router} from '@angular/router';

@Component({
  selector: 'app-cats',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="max-w-6xl mx-auto px-4 py-10">
      <h1 class="text-3xl font-bold mb-6">Gatos disponibles para adopción</h1>

      <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div *ngFor="let cat of cats"
             class="bg-white rounded-2xl shadow p-4 flex flex-col">
          <img [src]="cat.imagenUrl"
               [alt]="cat.nombre"
               class="rounded-xl h-56 w-full object-cover mb-3">

          <h2 class="text-xl font-semibold">{{ cat.nombre }}</h2>
          <p class="text-sm text-gray-600">
            {{ cat.edad }} año(s) · {{ cat.sexo }}
          </p>
          <p class="text-sm text-gray-700 mt-2 line-clamp-3">
            {{ cat.descripcion }}
          </p>

          <button
  class="mt-4 bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700"
  (click)="irAdoptar(cat.id)">
  Quiero adoptar
</button>

        </div>
      </div>
    </div>
  `,
})
export class CatsComponent implements OnInit {

  cats: Cat[] = [];

  constructor(private catsService: CatsService,
              private router: Router) {}

  ngOnInit(): void {
    this.catsService.getDisponibles().subscribe({
      next: (data) => this.cats = data,
      error: () => alert('Error al cargar los gatos')
    });
  }

  irAdoptar(id: number) {
    this.router.navigate(['/cats', id, 'adopt']);
  }
}