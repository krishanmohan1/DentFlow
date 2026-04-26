import { Component, computed, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { filter } from 'rxjs';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'df-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, MatButtonModule, MatIconModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly currentUrl = signal(this.router.url);
  readonly loggedIn = computed(() => this.auth.isLoggedIn());
  readonly showDoctorShell = computed(() => {
    const url = this.currentUrl();
    return this.loggedIn() && url.startsWith('/doctor') && !url.startsWith('/doctor/login');
  });

  constructor() {
    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => this.currentUrl.set(event.urlAfterRedirects));
  }

  logout(): void {
    this.auth.logout();
  }
}
