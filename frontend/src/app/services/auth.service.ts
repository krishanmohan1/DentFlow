import { Injectable, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { tap } from 'rxjs';
import { ApiService } from './api.service';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly api = inject(ApiService);
  private readonly router = inject(Router);
  private readonly tokenKey = 'dentaflow.token';
  private readonly token = signal<string | null>(localStorage.getItem(this.tokenKey));

  readonly isLoggedIn = computed(() => Boolean(this.token()));

  login(username: string, password: string) {
    return this.api.login(username, password).pipe(
      tap((response) => {
        localStorage.setItem(this.tokenKey, response.token);
        this.token.set(response.token);
      })
    );
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
    this.token.set(null);
    this.router.navigateByUrl('/doctor/login');
  }

  getToken(): string | null {
    return this.token();
  }
}
