import { Component, EventEmitter, Input, Output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatTableModule } from '@angular/material/table';
import { Appointment, AppointmentStatus } from '../../services/models';

@Component({
  selector: 'df-appointment-list',
  standalone: true,
  imports: [DatePipe, MatButtonModule, MatMenuModule, MatTableModule],
  templateUrl: './appointment-list.component.html',
  styleUrl: './appointment-list.component.scss'
})
export class AppointmentListComponent {
  @Input() appointments: Appointment[] = [];
  @Input() editable = false;
  @Output() statusChange = new EventEmitter<{ appointment: Appointment; status: AppointmentStatus }>();

  readonly columns = ['time', 'patient', 'phone', 'treatment', 'status', 'actions'];
  readonly statuses: AppointmentStatus[] = ['PENDING', 'CONFIRMED', 'DONE', 'CANCELLED'];
}
