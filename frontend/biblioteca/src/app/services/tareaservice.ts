import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Tareadto } from '../interfaces/tareadto';

@Injectable({
  providedIn: 'root',
})
export class Tareaservice {
  private apiUrl = 'http://localhost:3000/api/tareas';

  constructor(private http: HttpClient) {}

  getTareas(): Observable<Tareadto[]> {
    return this.http.get<Tareadto[]>(this.apiUrl);
  }

  getTareaById(id: number): Observable<Tareadto> {
    return this.http.get<Tareadto>(`${this.apiUrl}/${id}`);
  }

  getTareasByEstado(estadoId: number): Observable<Tareadto[]> {
    return this.http.get<Tareadto[]>(`${this.apiUrl}/estado/${estadoId}`);
  }

  createTarea(tarea: Tareadto): Observable<Tareadto> {
    return this.http.post<Tareadto>(this.apiUrl, tarea);
  }

  updateTarea(id: number, tarea: Tareadto): Observable<Tareadto> {
    return this.http.put<Tareadto>(`${this.apiUrl}/${id}`, tarea);
  }

  deleteTarea(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
