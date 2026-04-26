import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { BookingFormComponent } from '../../components/booking-form/booking-form.component';

@Component({
  selector: 'df-booking',
  standalone: true,
  imports: [RouterLink, MatButtonModule, BookingFormComponent],
  templateUrl: './booking.component.html',
  styleUrl: './booking.component.scss'
})
export class BookingComponent {
}
