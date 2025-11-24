import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CatsService } from '../../services/cats.service';
import { Cat } from '../../models/cat.model';

@Component({
  selector: 'app-admin-cats',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="max-w-6xl mx-auto px-4 py-8">
      <h1 class="text-2xl font-bold mb-4">Panel admin - Gatos</h1>

      <!-- Formulario crear / editar -->
      <div class="bg-white shadow rounded-xl p-4 mb-6">
        <h2 class="text-lg font-semibold mb-3">
          {{ editMode ? 'Editar gato' : 'Nuevo gato' }}
        </h2>

        <form (ngSubmit)="save()">
          <div class="grid md:grid-cols-2 gap-4">
            <div>
              <label class="text-sm">Nombre</label>
              <input class="border p-2 w-full"
                     [(ngModel)]="form.nombre" name="nombre" required>
            </div>

            <div>
              <label class="text-sm">Edad (años)</label>
              <input class="border p-2 w-full" type="number"
                     [(ngModel)]="form.edad" name="edad" required>
            </div>

            <div>
              <label class="text-sm">Sexo</label>
              <select class="border p-2 w-full"
                      [(ngModel)]="form.sexo" name="sexo" required>
                <option value="">Seleccionar</option>
                <option value="Macho">Macho</option>
                <option value="Hembra">Hembra</option>
              </select>
            </div>

            <div>
              <label class="text-sm">Estado</label>
              <select class="border p-2 w-full"
                      [(ngModel)]="form.estado" name="estado" required>
                <option value="DISPONIBLE">DISPONIBLE</option>
                <option value="RESERVADO">RESERVADO</option>
                <option value="ADOPTADO">ADOPTADO</option>
              </select>
            </div>

            <div class="md:col-span-2">
              <label class="text-sm">URL de imagen</label>
              <input class="border p-2 w-full"
                     [(ngModel)]="form.imagenUrl" name="imagenUrl">
            </div>

            <div class="md:col-span-2">
              <label class="text-sm">Descripción</label>
              <textarea class="border p-2 w-full" rows="3"
                        [(ngModel)]="form.descripcion" name="descripcion"></textarea>
            </div>
          </div>

          <div class="mt-4 flex gap-3">
            <button type="submit"
                    class="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700">
              {{ editMode ? 'Actualizar' : 'Crear' }}
            </button>

            <button *ngIf="editMode" type="button"
                    (click)="cancelEdit()"
                    class="border border-gray-400 px-4 py-2 rounded">
              Cancelar
            </button>
          </div>
        </form>
      </div>

      <!-- Tabla de gatos -->
      <div class="bg-white shadow rounded-xl p-4">
        <h2 class="text-lg font-semibold mb-3">Listado de gatos</h2>

        <table class="w-full text-sm border-collapse">
          <thead>
            <tr class="bg-gray-100">
              <th class="border p-2">ID</th>
              <th class="border p-2">Nombre</th>
              <th class="border p-2">Edad</th>
              <th class="border p-2">Sexo</th>
              <th class="border p-2">Estado</th>
              <th class="border p-2">Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let cat of cats">
              <td class="border p-2 text-center">{{ cat.id }}</td>
              <td class="border p-2">{{ cat.nombre }}</td>
              <td class="border p-2 text-center">{{ cat.edad }}</td>
              <td class="border p-2 text-center">{{ cat.sexo }}</td>
              <td class="border p-2 text-center">{{ cat.estado }}</td>
              <td class="border p-2 text-center">
                <button class="text-blue-600 mr-2" (click)="edit(cat)">
                  Editar
                </button>
                <button class="text-red-600" (click)="remove(cat)">
                  Eliminar
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
})
export class AdminCatsComponent implements OnInit {

  cats: Cat[] = [];

  editMode = false;
  editingId: number | null = null;

  form: Cat = {
    id: 0,
    nombre: '',
    edad: 0,
    sexo: '',
    descripcion: '',
    imagenUrl: '',
    estado: 'DISPONIBLE'
  };

  constructor(private catsService: CatsService) {}

  ngOnInit(): void {
    this.loadCats();
  }

  loadCats() {
    this.catsService.getAllAdmin().subscribe({
      next: (data) => this.cats = data,
      error: () => alert('Error al cargar los gatos (admin)')
    });
  }

  save() {
    if (this.editMode && this.editingId !== null) {
      this.catsService.updateAdmin(this.editingId, this.form).subscribe({
        next: () => {
          alert('Gato actualizado');
          this.editMode = false;
          this.editingId = null;
          this.resetForm();
          this.loadCats();
        },
        error: () => alert('Error al actualizar gato')
      });
    } else {
      this.catsService.createAdmin(this.form).subscribe({
        next: () => {
          alert('Gato creado');
          this.resetForm();
          this.loadCats();
        },
        error: () => alert('Error al crear gato')
      });
    }
  }

  edit(cat: Cat) {
    this.editMode = true;
    this.editingId = cat.id;
    this.form = { ...cat };
  }

  cancelEdit() {
    this.editMode = false;
    this.editingId = null;
    this.resetForm();
  }

  remove(cat: Cat) {
    if (!confirm(`¿Eliminar a ${cat.nombre}?`)) return;
    this.catsService.deleteAdmin(cat.id).subscribe({
      next: () => {
        alert('Gato eliminado');
        this.loadCats();
      },
      error: () => alert('Error al eliminar gato')
    });
  }

  resetForm() {
    this.form = {
      id: 0,
      nombre: '',
      edad: 0,
      sexo: '',
      descripcion: '',
      imagenUrl: '',
      estado: 'DISPONIBLE'
    };
  }
}
