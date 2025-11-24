import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-donacion',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './donacion.component.html',
})
export class DonacionComponent {
  donacion: any = {
    tipoDonante: 'natural',
    nombre: '',
    razonSocial: '',
    monto: null,
    metodoPago: 'yape',
  };

  constructor(private http: HttpClient) {}

  enviarDonacion() {
    this.http.post('http://localhost:8080/api/donaciones', this.donacion)
      .subscribe({
        next: () => alert('Donación registrada correctamente'),
        error: () => alert('Error al registrar la donación')
      });
  }
}
