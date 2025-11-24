import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CatsService } from '../../services/cats.service';
import { AdoptionService } from '../../services/adoption.service';
import { Cat } from '../../models/cat.model';

@Component({
  selector: 'app-cat-adoption',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="max-w-4xl mx-auto px-4 py-10" *ngIf="cat">
      <div class="grid md:grid-cols-2 gap-8">
        
        <div>
          <img [src]="cat.imagenUrl"
               [alt]="cat.nombre"
               class="rounded-2xl w-full h-72 object-cover mb-4">
          <h2 class="text-2xl font-bold mb-2">{{ cat.nombre }}</h2>
          <p class="text-sm text-gray-600">
            {{ cat.edad }} año(s) · {{ cat.sexo }}
          </p>
          <p class="mt-3 text-gray-700">
            {{ cat.descripcion }}
          </p>
        </div>

        <div>
          <h3 class="text-xl font-semibold mb-4">
            Solicitud de adopción
          </h3>

          <form (ngSubmit)="enviar()">
            <input class="border p-2 w-full mb-3"
                   placeholder="Tu nombre completo"
                   [(ngModel)]="nombre"
                   name="nombre"
                   required>

            <input class="border p-2 w-full mb-3"
                   placeholder="Tu email"
                   [(ngModel)]="email"
                   name="email"
                   type="email"
                   required>

            <input class="border p-2 w-full mb-3"
                   placeholder="Tu teléfono"
                   [(ngModel)]="telefono"
                   name="telefono"
                   required>

            <textarea class="border p-2 w-full mb-3"
                      rows="4"
                      placeholder="Cuéntanos por qué quieres adoptar a este michi"
                      [(ngModel)]="mensaje"
                      name="mensaje"
                      required></textarea>

            <button class="bg-purple-600 text-white py-2 px-4 rounded w-full hover:bg-purple-700">
              Enviar solicitud
            </button>
          </form>
        </div>
      </div>
    </div>
  `,
})
export class CatAdoptionComponent implements OnInit {

  catId!: number;
  cat?: Cat;

  nombre = '';
  email = '';
  telefono = '';
  mensaje = '';

  constructor(
    private route: ActivatedRoute,
    private catsService: CatsService,
    private adoptionService: AdoptionService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.catId = Number(this.route.snapshot.paramMap.get('id'));
    this.catsService.getById(this.catId).subscribe({
      next: (cat) => this.cat = cat,
      error: () => alert('No se pudo cargar la información del gato')
    });
  }

  enviar() {
  this.adoptionService.crearSolicitud({
    catId: this.catId,
    nombre: this.nombre,
    email: this.email,
    telefono: this.telefono,
    mensaje: this.mensaje
  }).subscribe({
    next: (res) => {
      console.log(res); // debería decir: "Solicitud de adopción enviada"
      alert('Solicitud enviada. Pronto se comunicarán contigo 😺');
      this.router.navigate(['/cats']);
    },
    error: (err) => {
      console.error(err);
      alert('Error al enviar la solicitud, intenta de nuevo.');
    }
  });
  }
}
