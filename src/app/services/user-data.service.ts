import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { User, UserPageResponse } from '../models/user.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class UserDataService {
  private http = inject(HttpClient);

  getUsers(page: number): Observable<UserPageResponse> {
    return this.http.get<{ users: User[] }>('/mock-data/users.json').pipe(
      map(data => {
        const startIndex = page * environment.pageSize;
        const endIndex = startIndex + environment.pageSize;
        return {
          count: data.users.length,
          results: data.users.slice(startIndex, endIndex)
        };
      })
    );
  }
}
