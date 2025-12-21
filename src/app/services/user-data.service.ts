import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { User, UserPageResponse } from '../models/user.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class UserDataService {
  private http = inject(HttpClient);

  // Signal-based state
  private _pageData = signal<UserPageResponse>({ results: [], count: 0 });
  private _isLoading = signal(false);
  private _allUsers = signal<User[]>([]);

  // Public readonly signals
  pageData = this._pageData.asReadonly();
  isLoading = this._isLoading.asReadonly();

  // Load users for a specific page
  loadUsers(page: number): void {
    this._isLoading.set(true);

    this.http.get<{ users: User[] }>('/mock-data/users.json').subscribe({
      next: (data) => {
        // Store all users for future pagination
        this._allUsers.set(data.users);

        // Calculate page data
        const startIndex = page * environment.pageSize;
        const endIndex = startIndex + environment.pageSize;

        this._pageData.set({
          count: data.users.length,
          results: data.users.slice(startIndex, endIndex)
        });

        this._isLoading.set(false);
      },
      error: (error) => {
        console.error('Error loading users:', error);
        this._isLoading.set(false);
      }
    });
  }

  // Get page data from already loaded users (for better performance)
  getPageFromCache(page: number): void {
    const allUsers = this._allUsers();
    if (allUsers.length === 0) {
      // No cache, load from server
      this.loadUsers(page);
      return;
    }

    const startIndex = page * environment.pageSize;
    const endIndex = startIndex + environment.pageSize;

    this._pageData.set({
      count: allUsers.length,
      results: allUsers.slice(startIndex, endIndex)
    });
  }
}
