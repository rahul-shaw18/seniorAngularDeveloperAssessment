import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { UserType } from '../types/user-type';
import { Observable } from 'rxjs';
import { Apollo, gql } from 'apollo-angular';

const query = gql`
  query ExampleQuery {
    countries {
      continent {
        countries {
          continent {
            name
          }
        }
      }
    }
  }
`;

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private readonly http = inject(HttpClient);
  private readonly apollo = inject(Apollo);
  private readonly api = 'https://jsonplaceholder.typicode.com/users';

  getUser(): Observable<UserType[]> {
    return this.http.get<UserType[]>(this.api);
  }

  getUserById(id: string): Observable<UserType> {
    return this.http.get<UserType>(`${this.api}/${id}`);
  }

  getGraphQLCountries() {
    return this.apollo.watchQuery({
      query: query,
    });
  }
}
