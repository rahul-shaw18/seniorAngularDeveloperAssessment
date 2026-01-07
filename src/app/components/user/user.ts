import { ApiService } from './../../services/api-service';
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime } from 'rxjs';
import { UserFilterPipe } from '../../pipes/user-filter-pipe';
import { UserState } from '../../types/user-type';
import { Role, Status } from '../../enums/user-enum';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-user',
  imports: [ReactiveFormsModule, UserFilterPipe, RouterLink],
  templateUrl: './user.html',
})
export class User implements OnInit {
  private readonly apiService = inject(ApiService);
  protected readonly usersState = signal<UserState>({ status: 'loading' });

  protected inputControl = new FormControl('');
  protected inputText = signal<string>('');

  ngOnInit(): void {
    this.loadUsers();
    this.inputControl.valueChanges
      .pipe(debounceTime(300))
      .subscribe((value) => this.inputText.set(value ?? ''));
  }

  loadUsers(): void {
    this.usersState.set({ status: 'loading' });

    this.apiService.getUser().subscribe({
      next: (users) => {
        const extendedUsers = users.map((user) => ({
          ...user,
          role: this.randomRole(),
          status: this.randomStatus(),
          joinDate: this.randomJoinDate(),
        }));

        this.usersState.set({
          status: 'success',
          data: extendedUsers,
        });
      },
      error: (err) => {
        this.usersState.set({
          status: 'error',
          error: err,
        });
      },
    });
  }

  private randomRole(): Role {
    const roles: Role[] = [Role.Admin, Role.User, Role.Manager];
    return roles[Math.floor(Math.random() * roles.length)];
  }

  private randomStatus(): Status {
    return Math.random() > 0.5 ? Status.Active : Status.Inactive;
  }

  private randomJoinDate(): string {
    const start = new Date(2020, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28));

    return start.toISOString().split('T')[0];
  }
}
