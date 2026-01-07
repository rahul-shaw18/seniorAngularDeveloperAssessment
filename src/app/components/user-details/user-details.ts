import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ApiService } from '../../services/api-service';
import { UserType } from '../../types/user-type';

type UserDetailState =
  | { status: 'loading' }
  | { status: 'error'; error: string }
  | { status: 'success'; data: UserType };

@Component({
  selector: 'app-user-details',
  imports: [RouterLink],
  templateUrl: './user-details.html',
})
export class UserDetails implements OnInit {
  private activatedRoute = inject(ActivatedRoute);
  private readonly apiService = inject(ApiService);

  protected readonly userDetailState = signal<UserDetailState>({ status: 'loading' });

  constructor() {
    console.log(this.activatedRoute.snapshot.params['id']);
  }

  ngOnInit(): void {
    this.loadData();
  }

  loadData() {
    this.userDetailState.set({ status: 'loading' });
    this.apiService.getUserById(this.activatedRoute.snapshot.params['id']).subscribe({
      next: (user) => {
        this.userDetailState.set({ status: 'success', data: user });
      },
      error: (err) => {
        this.userDetailState.set({ status: 'error', error: err.status + ' ' + err.statusText});
      },
    });
  }
}
