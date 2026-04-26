import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ApiService } from '../../services/api.service';
import { DashboardStats } from '../../services/models';
import { AppointmentListComponent } from '../../components/appointment-list/appointment-list.component';
import { StatCardComponent } from '../../components/stat-card/stat-card.component';

@Component({
  selector: 'df-dashboard',
  standalone: true,
  imports: [CurrencyPipe, DecimalPipe, MatProgressSpinnerModule, AppointmentListComponent, StatCardComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  private readonly api = inject(ApiService);
  stats?: DashboardStats;
  loading = true;
  error = '';

  ngOnInit(): void {
    this.api.dashboard().subscribe({
      next: (stats) => {
        this.stats = stats;
        this.loading = false;
      },
      error: () => {
        this.error = 'Dashboard could not be loaded.';
        this.loading = false;
      }
    });
  }
}
