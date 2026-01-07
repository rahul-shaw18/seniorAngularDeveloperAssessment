import { UserDetails } from './components/user-details/user-details';
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'user',
    loadComponent: () => import('./components/user/user').then((m) => m.User),
  },
  {
    path: 'user/:id',
    loadComponent: () =>
      import('./components/user-details/user-details').then((m) => m.UserDetails),
  },
  {
    path: '**',
    redirectTo: '/user',
    pathMatch: 'full',
  }
];
