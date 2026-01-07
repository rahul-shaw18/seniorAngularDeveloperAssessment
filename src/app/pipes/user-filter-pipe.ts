import { Pipe, PipeTransform } from '@angular/core';
import { ExtendedUser } from '../types/user-type';

@Pipe({
  name: 'userFilter',
})
export class UserFilterPipe implements PipeTransform {
  transform(user: ExtendedUser[], searchText: string): ExtendedUser[] {
    return user.filter(
      (u) =>
        u.name.toLowerCase().includes(searchText.toLowerCase()) ||
        u.email.toLowerCase().includes(searchText.toLowerCase()) ||
        u.username.toLowerCase().includes(searchText.toLowerCase()) ||
        u.address.street.toLowerCase().includes(searchText.toLowerCase())
    );
  }
}
