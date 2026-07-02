import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Estudiante } from '../models/models';

@Injectable({ providedIn: 'root' })
export class EstudianteService {

  private url: string;

  constructor(private http: HttpClient, private api: ApiService) {
    this.url = `${this.api.baseUrl}/estudiantes`;
  }

  getAll(): Observable<Estudiante[]>                              { return this.http.get<Estudiante[]>(this.url); }
  getById(id: number): Observable<Estudiante>                    { return this.http.get<Estudiante>(`${this.url}/${id}`); }
  create(e: Estudiante): Observable<Estudiante>                  { return this.http.post<Estudiante>(this.url, e); }
  update(id: number, e: Estudiante): Observable<Estudiante>      { return this.http.put<Estudiante>(`${this.url}/${id}`, e); }
  delete(id: number): Observable<string>                         { return this.http.delete(`${this.url}/${id}`, { responseType: 'text' }); }
  restaurar(id: number): Observable<string>                      { return this.http.put(`${this.url}/${id}/restaurar`, {}, { responseType: 'text' }); }

  exportarExcel(): Observable<Blob>  { return this.http.get(`${this.url}/exportar/excel`, { responseType: 'blob' }); }
  exportarPDF(): Observable<Blob>    { return this.http.get(`${this.url}/exportar/pdf`,   { responseType: 'blob' }); }

  importarCSV(archivo: File): Observable<string> {
    const form = new FormData();
    form.append('archivo', archivo);
    return this.http.post(`${this.url}/importar/csv`, form, { responseType: 'text' });
  }
}
