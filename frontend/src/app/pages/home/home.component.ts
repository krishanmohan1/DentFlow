import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { BookingFormComponent } from '../../components/booking-form/booking-form.component';

interface Treatment {
  title: string;
  text: string;
  icon: string;
}

interface Testimonial {
  name: string;
  text: string;
}

@Component({
  selector: 'df-home',
  standalone: true,
  imports: [RouterLink, MatButtonModule, MatIconModule, BookingFormComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  readonly treatments: Treatment[] = [
    { title: 'Dental consultation', text: 'Clear diagnosis, treatment plan, and next steps in one calm visit.', icon: 'health_and_safety' },
    { title: 'Cleaning and whitening', text: 'Gentle scaling, polishing, and smile-brightening care.', icon: 'auto_fix_high' },
    { title: 'Root canal care', text: 'Pain-focused treatment with careful follow-up and reminders.', icon: 'medical_services' },
    { title: 'Implants and crowns', text: 'Restorative options for stronger bite and natural-looking smiles.', icon: 'workspace_premium' },
    { title: 'Braces and aligners', text: 'Straightening plans for teens and adults with monthly tracking.', icon: 'timeline' },
    { title: 'Emergency dentistry', text: 'Fast slots for pain, swelling, broken teeth, and urgent care.', icon: 'emergency' }
  ];

  readonly testimonials: Testimonial[] = [
    { name: 'Meera Iyer', text: 'The booking was easy and the reminder helped me reach on time. The doctor explained every step clearly.' },
    { name: 'Aarav Sharma', text: 'Clean clinic, polite staff, and no confusion about appointment timing. Very smooth experience.' },
    { name: 'Nisha Verma', text: 'I was nervous about root canal treatment, but the team made it comfortable and simple.' }
  ];

  readonly gallery = [
    'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=900&q=80'
  ];
}
