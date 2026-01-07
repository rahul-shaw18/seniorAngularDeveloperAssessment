import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ApiService } from '../../services/api-service';
import { UserType } from '../../types/user-type';
import { Subscription } from 'rxjs';

type UserDetailState =
  | { status: 'loading' }
  | { status: 'error'; error: string }
  | { status: 'success'; data: UserType };

@Component({
  selector: 'app-user-details',
  imports: [RouterLink],
  templateUrl: './user-details.html',
})
export class UserDetails implements OnInit, OnDestroy {
  private activatedRoute = inject(ActivatedRoute);
  private readonly apiService = inject(ApiService);

  protected readonly userDetailState = signal<UserDetailState>({ status: 'loading' });
  private subscription = new Subscription();

  constructor() {
    console.log(this.activatedRoute.snapshot.params['id']);
  }

  ngOnInit(): void {
    this.loadData();
    this.loadGraphQLData();
  }

  loadData() {
    this.userDetailState.set({ status: 'loading' });
    this.subscription.add(
      this.apiService
        .getUserById(this.activatedRoute.snapshot.params['id'])
        .subscribe({
          next: (user) => {
            this.userDetailState.set({ status: 'success', data: user });
          },
          error: (err) => {
            this.userDetailState.set({ status: 'error', error: err.status + ' ' + err.statusText });
          },
        })
    );
  }

  loadGraphQLData() {
    this.subscription.add(
      this.apiService.getGraphQLCountries().valueChanges.subscribe({
        next: (result) => {
          console.log('GraphQL Data:', result.data);
        },
      })
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
  //we can also use takeUntilDestroy() from angular interop this also unsubcscribe automatically when angular component is destroyed along with DestroyRef 
}
