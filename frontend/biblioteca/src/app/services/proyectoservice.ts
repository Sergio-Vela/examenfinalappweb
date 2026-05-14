import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Proyectodto } from '../interfaces/proyectodto';

@Injectable({
  providedIn: 'root',
})
export class Proyectoservice {
  private apiUrl = 'http://localhost:3000/api/proyectos';

  constructor(private http: HttpClient) {}

  getProyectos(): Observable<Proyectodto[]> {
    return this.http.get<Proyectodto[]>(this.apiUrl);
  }

  getProyectoById(id: number): Observable<Proyectodto> {
    return this.http.get<Proyectodto>(`${this.apiUrl}/${id}`);
  }

  createProyecto(proyecto: Proyectodto): Observable<Proyectodto> {
    return this.http.post<Proyectodto>(this.apiUrl, proyecto);
  }

  updateProyecto(id: number, proyecto: Proyectodto): Observable<Proyectodto> {
    return this.http.put<Proyectodto>(`${this.apiUrl}/${id}`, proyecto);
  }

  deleteProyecto(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
