import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  form = {
    username: '',
    password: '',
    parentId: ''
  };

  constructor(private auth: AuthService, private router: Router) { }

  register() {
    console.log('Registering:', this.form);

    this.auth.register(this.form).subscribe({
      next: (res) => {
        alert('Registration successful! Please login.');
        this.router.navigate(['/']);
      },
      error: (err) => {
        alert(err.error?.msg || 'Registration failed');
      }
    });
  }
}
