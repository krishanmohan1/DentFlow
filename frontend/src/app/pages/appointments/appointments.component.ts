import { DatePipe, NgFor } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { finalize } from 'rxjs';
import { AppointmentListComponent } from '../../components/appointment-list/appointment-list.component';
import { ApiService } from '../../services/api.service';
import { Appointment, AppointmentStatus } from '../../services/models';

@Component({
  selector: 'df-appointments',
  standalone: true,
  imports: [
    DatePipe,
    NgFor,
    ReactiveFormsModule,
    MatButtonModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatProgressSpinnerModule,
    MatSelectModule,
    AppointmentListComponent
  ],
  templateUrl: './appointments.component.html',
  styleUrl: './appointments.component.scss'
})
export class AppointmentsComponent implements OnInit {
  private readonly api = inject(ApiService);
  private readonly dialog = inject(MatDialog);
  private readonly fb = inject(FormBuilder);

  readonly statusFilter = this.fb.nonNullable.control<AppointmentStatus | ''>('');
  selectedDate = new Date();
  appointments: Appointment[] = [];
  loading = false;
  error = '';

  readonly monthDays = Array.from({ length: 14 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() + index);
    return date;
  });

  ngOnInit(): void {
    this.load();
    this.statusFilter.valueChanges.subscribe(() => this.load());
  }

  select(date: Date): void {
    this.selectedDate = date;
    this.load();
  }

  load(): void {
    this.loading = true;
    this.error = '';
    this.api.appointments(this.toDate(this.selectedDate), this.statusFilter.value)
      .pipe(finalize(() => this.loading = false))
      .subscribe({
        next: (items) => this.appointments = items,
        error: () => this.error = 'Appointments could not be loaded.'
      });
  }

  open(): void {
    this.dialog.open(AppointmentDialogComponent, {
      data: { date: this.toDate(this.selectedDate) },
      width: '560px'
    }).afterClosed().subscribe((saved) => {
      if (saved) {
        this.load();
      }
    });
  }

  updateStatus(event: { appointment: Appointment; status: AppointmentStatus }): void {
    if (!event.appointment.id) {
      return;
    }
    const revenue = event.status === 'DONE' ? Number(prompt('Revenue received', String(event.appointment.revenue ?? 0)) ?? 0) : undefined;
    this.api.updateAppointmentStatus(event.appointment.id, event.status, revenue).subscribe(() => this.load());
  }

  isSelected(date: Date): boolean {
    return this.toDate(date) === this.toDate(this.selectedDate);
  }

  private toDate(date: Date): string {
    const copy = new Date(date);
    copy.setMinutes(copy.getMinutes() - copy.getTimezoneOffset());
    return copy.toISOString().slice(0, 10);
  }
}

@Component({
  selector: 'df-appointment-dialog',
  standalone: true,
  imports: [ReactiveFormsModule, MatButtonModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatSelectModule],
  template: `
    <h2 mat-dialog-title>New appointment</h2>
    <form mat-dialog-content [formGroup]="form" class="dialog-form">
      <mat-form-field appearance="outline">
        <mat-label>Patient ID</mat-label>
        <input matInput type="number" formControlName="patientId">
      </mat-form-field>
      <mat-form-field appearance="outline">
        <mat-label>Date</mat-label>
        <input matInput type="date" formControlName="date">
      </mat-form-field>
      <mat-form-field appearance="outline">
        <mat-label>Time</mat-label>
        <mat-select formControlName="time">
          @for (time of times; track time) {
            <mat-option [value]="time">{{ time }}</mat-option>
          }
        </mat-select>
      </mat-form-field>
      <mat-form-field appearance="outline">
        <mat-label>Treatment</mat-label>
        <mat-select formControlName="treatmentType">
          @for (treatment of treatments; track treatment) {
            <mat-option [value]="treatment">{{ treatment }}</mat-option>
          }
        </mat-select>
      </mat-form-field>
      <mat-form-field appearance="outline">
        <mat-label>Notes</mat-label>
        <textarea matInput formControlName="notes"></textarea>
      </mat-form-field>
      @if (error) {
        <p class="error-text">{{ error }}</p>
      }
    </form>
    <div mat-dialog-actions align="end">
      <button mat-button mat-dialog-close>Cancel</button>
      <button mat-flat-button color="primary" type="button" (click)="save()">Create</button>
    </div>
  `,
  styles: [`
    .dialog-form {
      display: grid;
      gap: 12px;
      padding-top: 8px;
    }
  `]
})
export class AppointmentDialogComponent {
  private readonly fb = inject(FormBuilder);
  private readonly api = inject(ApiService);
  private readonly dialogRef = inject(MatDialogRef<AppointmentDialogComponent>);
  readonly data = inject<{ date: string }>(MAT_DIALOG_DATA);

  readonly treatments = ['Consultation', 'Cleaning', 'Root Canal', 'Braces', 'Implant', 'Whitening'];
  readonly times = ['09:00', '10:00', '11:00', '12:00', '15:00', '16:00', '17:00', '18:00'];
  error = '';

  readonly form = this.fb.nonNullable.group({
    patientId: [0, [Validators.required, Validators.min(1)]],
    date: [this.data.date, Validators.required],
    time: ['', Validators.required],
    treatmentType: ['', Validators.required],
    notes: ['']
  });

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.api.createAppointment(this.form.getRawValue()).subscribe({
      next: () => this.dialogRef.close(true),
      error: (err) => this.error = err?.error?.message ?? 'Appointment could not be created.'
    });
  }
}
