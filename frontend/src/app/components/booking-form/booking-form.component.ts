import { Component, EventEmitter, Output, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatNativeDateModule } from '@angular/material/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { finalize } from 'rxjs';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'df-booking-form',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatButtonModule,
    MatDatepickerModule,
    MatFormFieldModule,
    MatInputModule,
    MatNativeDateModule,
    MatProgressSpinnerModule,
    MatSelectModule
  ],
  templateUrl: './booking-form.component.html',
  styleUrl: './booking-form.component.scss'
})
export class BookingFormComponent {
  private readonly fb = inject(FormBuilder);
  private readonly api = inject(ApiService);

  @Output() booked = new EventEmitter<void>();

  readonly treatments = ['Consultation', 'Cleaning', 'Root Canal', 'Braces', 'Implant', 'Whitening'];
  readonly times = ['09:00', '10:00', '11:00', '12:00', '15:00', '16:00', '17:00', '18:00'];
  readonly minDate = new Date();
  loading = false;
  message = '';
  error = '';

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(140)]],
    phone: ['', [Validators.required, Validators.pattern(/^[0-9+\-\s]{8,20}$/)]],
    date: [new Date(), Validators.required],
    time: ['', Validators.required],
    treatmentType: ['', Validators.required]
  });

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.loading = true;
    this.message = '';
    this.error = '';
    const value = this.form.getRawValue();
    this.api.publicBooking({
      name: value.name,
      phone: value.phone,
      date: this.toDate(value.date),
      time: value.time,
      treatmentType: value.treatmentType
    }).pipe(finalize(() => this.loading = false)).subscribe({
      next: () => {
        this.message = 'Appointment booked. WhatsApp confirmation is on its way.';
        this.form.reset({ name: '', phone: '', date: new Date(), time: '', treatmentType: '' });
        this.booked.emit();
      },
      error: (err) => this.error = err?.error?.message ?? 'Booking failed. Please try another slot.'
    });
  }

  private toDate(date: Date): string {
    const copy = new Date(date);
    copy.setMinutes(copy.getMinutes() - copy.getTimezoneOffset());
    return copy.toISOString().slice(0, 10);
  }
}
