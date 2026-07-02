import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Enrollment, EnrollmentRequest, DetailsEnrollment } from '../models/models';

@Injectable({ providedIn: 'root' })
export class EnrollmentService {

  private url: string;

  constructor(private http: HttpClient, private api: ApiService) {
    this.url = `${this.api.baseUrl}/enrollments`;
  }

  // ---- Cabecera ----
  getAll(): Observable<Enrollment[]>            { return this.http.get<Enrollment[]>(this.url); }
  getById(id: number): Observable<Enrollment>  { return this.http.get<Enrollment>(`${this.url}/${id}`); }
  create(r: EnrollmentRequest): Observable<Enrollment> { return this.http.post<Enrollment>(this.url, r); }

  // ---- Detalle ----
  getDetails(enrollmentId: number): Observable<DetailsEnrollment[]> {
    return this.http.get<DetailsEnrollment[]>(`${this.url}/${enrollmentId}/details`);
  }
  addDetail(enrollmentId: number, d: { typePayment: string; paymentDescription: string }): Observable<DetailsEnrollment> {
    return this.http.post<DetailsEnrollment>(`${this.url}/${enrollmentId}/details`, d);
  }
  deleteDetail(id: number): Observable<string> {
    return this.http.delete(`${this.url}/details/${id}`, { responseType: 'text' });
  }
}
