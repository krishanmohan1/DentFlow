import { Routes } from '@angular/router';
import { authGuard } from './services/auth.guard';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent) },
  { path: 'doctor/login', loadComponent: () => import('./pages/login/login.component').then(m => m.LoginComponent) },
  { path: 'login', redirectTo: 'doctor/login' },
  { path: 'book', loadComponent: () => import('./pages/booking/booking.component').then(m => m.BookingComponent) },
  {
    path: 'doctor',
    canActivateChild: [authGuard],
    children: [
      { path: 'dashboard', loadComponent: () => import('./pages/dashboard/dashboard.component').then(m => m.DashboardComponent) },
      { path: 'patients', loadComponent: () => import('./pages/patients/patients.component').then(m => m.PatientsComponent) },
      { path: 'appointments', loadComponent: () => import('./pages/appointments/appointments.component').then(m => m.AppointmentsComponent) },
      { path: 'whatsapp', loadComponent: () => import('./pages/whatsapp/whatsapp.component').then(m => m.WhatsappComponent) },
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' }
    ]
  },
  { path: 'dashboard', redirectTo: 'doctor/dashboard' },
  { path: 'patients', redirectTo: 'doctor/patients' },
  { path: 'appointments', redirectTo: 'doctor/appointments' },
  { path: 'whatsapp', redirectTo: 'doctor/whatsapp' },
  { path: '**', redirectTo: '' }
];
