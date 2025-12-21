import { Injectable, inject, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { toSignal } from '@angular/core/rxjs-interop';
import { map, shareReplay, catchError } from 'rxjs/operators';
import { of } from 'rxjs';
import { User, UserPageResponse } from '../models/user.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class UserDataService {
  private http = inject(HttpClient);

  // Signal to track current page
  private pageSignal = signal(0);

  // Load all users once and convert to signal
  private allUsers = toSignal(
    this.http.get<{ users: User[] }>('/mock-data/users.json').pipe(
      map(data => data.users),
      shareReplay(1), // Cache the result
      catchError(error => {
        console.error('Error loading users:', error);
        return of([]);
      })
    )
  );

  // Computed signal that combines page and users
  pageData = computed(() => {
    const page = this.pageSignal();
    const allUsers = this.allUsers() ?? [];

    const startIndex = page * environment.pageSize;
    const endIndex = startIndex + environment.pageSize;

    return {
      count: allUsers.length,
      results: allUsers.slice(startIndex, endIndex)
    };
  });

  // Loading state: true when allUsers is still undefined
  isLoading = computed(() => this.allUsers() === undefined);

  // Update the page (updates the signal!)
  setPage(page: number): void {
    this.pageSignal.set(page);
  }
}
