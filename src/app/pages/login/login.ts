import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth-service';
import { AuthGlobalConst } from '../../core/models/auth-constant';

@Component({
  imports: [FormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {

  login = {
    username: '',
    password: '',
  }

  constructor(private authService: AuthService, private router: Router) { }


  onSubmit(form: NgForm) {
    if (form.valid) {
      this.authService.loginUser(form.value).subscribe({
        next: (res: any) => {
          if (res.success) {
            console.log('ss', res)
            this.router.navigateByUrl("admin/dashboard");
            localStorage.setItem(AuthGlobalConst.LOGIN_KEY, JSON.stringify(res.data['employee']))
            localStorage.setItem(AuthGlobalConst.AUTHORIZATION, JSON.stringify(res.data['token']))
          }
          else {
            console.warn(res.message)
          }
        },
        error: (err) => console.warn(err)
      })
    }
    else {
      console.warn('form is not valid')
    }
  }

}
