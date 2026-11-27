import { DatePipe } from '@angular/common';
import { Component } from '@angular/core';
import { AuthGlobalConst } from '../../core/models/auth-constant';
import { IAuthUser } from '../../core/models/auth-user';

@Component({
  imports: [DatePipe],
  selector: 'app-profile',
  templateUrl: './profile.html',
})
export class Profile {
  readonly currentUser: IAuthUser = JSON.parse(
    localStorage.getItem(AuthGlobalConst.LOGIN_KEY) ?? '{}',
  );

  get initials(): string {
    return (this.currentUser.employeeName || 'User')
      .split(/\s+/)
      .filter(Boolean)
      .map((name) => name.charAt(0))
      .join('')
      .toUpperCase();
  }
}
