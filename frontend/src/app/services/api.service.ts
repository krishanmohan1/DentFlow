import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Appointment, AppointmentStatus, BookingRequest, DashboardStats, Page, Patient } from './models';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'http://localhost:9090/api';

  login(username: string, password: string): Observable<{ token: string; tokenType: string; expiresInMinutes: number }> {
    return this.http.post<{ token: string; tokenType: string; expiresInMinutes: number }>(`${this.baseUrl}/auth/login`, { username, password });
  }

  patients(search = '', page = 0, size = 10): Observable<Page<Patient>> {
    let params = new HttpParams().set('page', page).set('size', size).set('sort', 'createdAt,desc');
    if (search.trim()) {
      params = params.set('search', search.trim());
    }
    return this.http.get<Page<Patient>>(`${this.baseUrl}/patients`, { params });
  }

  createPatient(patient: Patient): Observable<Patient> {
    return this.http.post<Patient>(`${this.baseUrl}/patients`, patient);
  }

  updatePatient(id: number, patient: Patient): Observable<Patient> {
    return this.http.put<Patient>(`${this.baseUrl}/patients/${id}`, patient);
  }

  deletePatient(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/patients/${id}`);
  }

  appointments(date: string, status?: AppointmentStatus | ''): Observable<Appointment[]> {
    let params = new HttpParams().set('date', date);
    if (status) {
      params = params.set('status', status);
    }
    return this.http.get<Appointment[]>(`${this.baseUrl}/appointments`, { params });
  }

  createAppointment(appointment: Appointment): Observable<Appointment> {
    return this.http.post<Appointment>(`${this.baseUrl}/appointments`, appointment);
  }

  updateAppointmentStatus(id: number, status: AppointmentStatus, revenue?: number): Observable<Appointment> {
    return this.http.put<Appointment>(`${this.baseUrl}/appointments/${id}/status`, { status, revenue });
  }

  publicBooking(request: BookingRequest): Observable<Appointment> {
    return this.http.post<Appointment>(`${this.baseUrl}/bookings`, request);
  }

  dashboard(): Observable<DashboardStats> {
    return this.http.get<DashboardStats>(`${this.baseUrl}/dashboard`);
  }
}
