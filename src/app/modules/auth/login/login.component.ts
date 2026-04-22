import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit {
  form = {
    username: '',
    password: '',
    captcha: ''
  };

  captchaSvg: SafeHtml = '';

  constructor(
    private auth: AuthService, 
    private router: Router,
    private sanitizer: DomSanitizer
  ) { }

  ngOnInit() {
    if (this.auth.isLoggedIn()) {
      this.router.navigate(['/dashboard']);
      return;
    }
    this.refreshCaptcha();
  }

  refreshCaptcha() {
    this.auth.getCaptcha().subscribe({
      next: (svg: string) => {
        this.captchaSvg = this.sanitizer.bypassSecurityTrustHtml(svg);
      },
      error: err => console.error('Failed to load captcha', err)
    });
  }

  login() {
    this.auth.login(this.form).subscribe({
      next: () => {
        this.router.navigate(['/dashboard']);
      },
      error: err => {
        alert(err.error.msg || 'Login failed');
        this.refreshCaptcha();
        this.form.captcha = '';
      }
    });
  }
}
