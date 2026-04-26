export type AppointmentStatus = 'PENDING' | 'CONFIRMED' | 'DONE' | 'CANCELLED';

export interface Patient {
  id?: number;
  name: string;
  phone: string;
  email?: string;
  address?: string;
  dob?: string;
  bloodGroup?: string;
  createdAt?: string;
}

export interface Appointment {
  id?: number;
  patientId?: number;
  patientName?: string;
  patientPhone?: string;
  date: string;
  time: string;
  treatmentType: string;
  status?: AppointmentStatus;
  notes?: string;
  revenue?: number;
  createdAt?: string;
}

export interface BookingRequest {
  name: string;
  phone: string;
  date: string;
  time: string;
  treatmentType: string;
}

export interface Page<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
}

export interface DashboardStats {
  todayCount: number;
  totalPatients: number;
  noShowPercent: number;
  monthlyRevenue: number;
  inquiries: number;
  bookings: number;
  showedUp: number;
  todaySchedule: Appointment[];
  recentBookings: Appointment[];
}
