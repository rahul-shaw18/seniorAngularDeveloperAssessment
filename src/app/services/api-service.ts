import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { UserType } from '../types/user-type';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private readonly http = inject(HttpClient);
  private readonly api = 'https://jsonplaceholder.typicode.com/users';

  getUser(): Observable<UserType[]> {
    return this.http.get<UserType[]>(this.api);
  }

  getUserById(id: string): Observable<UserType> {
    return this.http.get<UserType>(`${this.api}/${id}`);
  }
}
