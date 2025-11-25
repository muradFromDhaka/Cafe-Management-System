import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  email = '';
  password = '';
  errorMsg = '';

  constructor(private router: Router) {}

  login() {
    if (this.email === 'admin@cafe.com' && this.password === '1234') {
      this.router.navigate(['/']);
    } else {
      this.errorMsg = 'ভুল ইমেইল বা পাসওয়ার্ড!';
    }
  }
}
