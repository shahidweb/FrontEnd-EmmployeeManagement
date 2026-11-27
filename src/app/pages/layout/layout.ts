import { NgClass } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthGlobalConst } from '../../core/models/auth-constant';
import { IAuthUser } from '../../core/models/auth-user';

@Component({
  imports: [NgClass, RouterLink, RouterLinkActive, RouterOutlet],
  selector: 'app-layout',
  styleUrl: './layout.css',
  templateUrl: './layout.html',
})
export class Layout {
  sidebarOpen = true;
  currentUser!: IAuthUser;

  constructor(private router: Router) {
    const currentUser = localStorage.getItem(AuthGlobalConst.LOGIN_KEY)
    if (currentUser) {
      this.currentUser = JSON.parse(currentUser || "");
    }
    else
      this.router.navigate(['/login'])


  }

  toggleSidebar() {
    this.sidebarOpen = !this.sidebarOpen;
  }

  get getFirstChar() {
    const username = this.currentUser.employeeName.split(" ").map((ch) => ch.charAt(0));
    return username.join("");
  }

  onLogout() {
    localStorage.removeItem(AuthGlobalConst.LOGIN_KEY);
    localStorage.removeItem(AuthGlobalConst.AUTHORIZATION)
  }
}
