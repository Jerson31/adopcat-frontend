import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AdoptionService {

  private api = 'http://localhost:8080/adoptions';

  constructor(private http: HttpClient) {}

  crearSolicitud(payload: {
    catId: number;
    nombre: string;
    email: string;
    telefono: string;
    mensaje: string;
  }): Observable<string> {
    return this.http.post(
      `${this.api}/public`,
      payload,
      { responseType: 'text' as 'json' }   // 👈 importantísimo
    );
  }
}
