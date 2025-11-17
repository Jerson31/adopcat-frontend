import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Cat } from '../models/cat.model';

@Injectable({
  providedIn: 'root'
})
export class CatsService {

  private api = 'http://localhost:8080/cats';

  constructor(private http: HttpClient) {}

  // público
  getDisponibles(): Observable<Cat[]> {
    return this.http.get<Cat[]>(`${this.api}/public`);
  }

  getById(id: number): Observable<Cat> {
    return this.http.get<Cat>(`${this.api}/public/${id}`);
  }

  // admin
  getAllAdmin(): Observable<Cat[]> {
    return this.http.get<Cat[]>(`${this.api}/admin`);
  }

  createAdmin(cat: Cat): Observable<Cat> {
    return this.http.post<Cat>(`${this.api}/admin`, cat);
  }

  updateAdmin(id: number, cat: Cat): Observable<Cat> {
    return this.http.put<Cat>(`${this.api}/admin/${id}`, cat);
  }

  deleteAdmin(id: number): Observable<void> {
    return this.http.delete<void>(`${this.api}/admin/${id}`);
  }
}
