import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { User, UserPageResponse } from '../models/user.model';

const PAGE_SIZE = 10;

@Injectable({
  providedIn: 'root'
})
export class UserDataService {
  private http = inject(HttpClient);

  getUsers(page: number): Observable<UserPageResponse> {
    return this.http.get<{ users: User[] }>('/mock-data/users.json').pipe(
      map(data => {
        const startIndex = page * PAGE_SIZE;
        const endIndex = startIndex + PAGE_SIZE;
        return {
          count: data.users.length,
          results: data.users.slice(startIndex, endIndex)
        };
      })
    );
  }
}
