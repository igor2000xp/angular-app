import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { toSignal } from '@angular/core/rxjs-interop';
import { BehaviorSubject, combineLatest, of } from 'rxjs';
import { switchMap, map, shareReplay, catchError, startWith } from 'rxjs/operators';
import { User, UserPageResponse } from '../models/user.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class UserDataService {
  private http = inject(HttpClient);

  // BehaviorSubject to trigger page changes
  private pageSubject$ = new BehaviorSubject<number>(0);

  // Load all users once and cache them
  private allUsers$ = this.http.get<{ users: User[] }>('/mock-data/users.json').pipe(
    map(data => data.users),
    shareReplay(1), // Cache the result
    catchError(error => {
      console.error('Error loading users:', error);
      return of([]);
    })
  );

  // Combine page changes with cached user data
  private pageData$ = combineLatest([
    this.pageSubject$,
    this.allUsers$
  ]).pipe(
    map(([page, allUsers]) => {
      const startIndex = page * environment.pageSize;
      const endIndex = startIndex + environment.pageSize;
      return {
        count: allUsers.length,
        results: allUsers.slice(startIndex, endIndex)
      };
    })
  );

  // Convert to signals
  pageData = toSignal(this.pageData$, {
    initialValue: { results: [], count: 0 }
  });

  isLoading = toSignal(
    this.allUsers$.pipe(
      map(() => false),
      startWith(true)
    ),
    { initialValue: true }
  );

  // Update the page (no subscribe needed!)
  setPage(page: number): void {
    this.pageSubject$.next(page);
  }
}
