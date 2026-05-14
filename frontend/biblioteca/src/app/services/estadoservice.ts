import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Estadodto } from '../interfaces/estadodto';

@Injectable({
  providedIn: 'root',
})
export class Estadoservice {
  private apiUrl = 'http://localhost:3000/api/estados';

  constructor(private http: HttpClient) {}

  getEstados(): Observable<Estadodto[]> {
    return this.http.get<Estadodto[]>(this.apiUrl);
  }

  getEstadoById(id: number): Observable<Estadodto> {
    return this.http.get<Estadodto>(`${this.apiUrl}/${id}`);
  }

  createEstado(estado: Estadodto): Observable<Estadodto> {
    return this.http.post<Estadodto>(this.apiUrl, estado);
  }

  updateEstado(id: number, estado: Estadodto): Observable<Estadodto> {
    return this.http.put<Estadodto>(`${this.apiUrl}/${id}`, estado);
  }

  deleteEstado(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
