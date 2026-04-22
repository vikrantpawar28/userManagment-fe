import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../../core/services/auth.service';
import { UserService } from '../../../core/services/user.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-create-user',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './create-user.component.html',
  styleUrl: './create-user.component.css'
})
export class CreateUserComponent implements OnInit {
  form = {
    username: '',
    password: '',
    parentId: '',
    role: 'USER'
  };

  currentUser: any;

  constructor(
    private auth: AuthService,
    private userService: UserService
  ) { }

  ngOnInit() {
    this.currentUser = this.auth.getUser();
    if (this.currentUser) {
      this.form.parentId = this.currentUser.id;
    }
  }

  create() {
    this.userService.createUser(this.form).subscribe({
      next: () => {
        alert('User created successfully');
        this.form.username = '';
        this.form.password = '';
      },
      error: (err) => alert(err.error.msg || 'Error creating user')
    });
  }
}
