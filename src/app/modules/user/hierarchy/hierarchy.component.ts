import { Component, OnInit } from '@angular/core';
import { UserService } from '../../../core/services/user.service';
import { FormsModule } from '@angular/forms'; 
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hierarchy',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './hierarchy.component.html',
  styleUrl: './hierarchy.component.css'
})
export class HierarchyComponent implements OnInit {

  users: any[] = [];
  selectedUserDownline: any[] = [];
  selectedUsername: string = '';

  constructor(private userService: UserService) { }

  ngOnInit() {
    this.loadHierarchy();
  }

  loadHierarchy() {
    this.userService.getHierarchy().subscribe({
      next: (res: any) => {
        this.users = res;
      },
      error: err => alert(err.error.msg || 'Error loading hierarchy')
    });
  }

  viewDownline(user: any) {
    this.selectedUsername = user.username;
    this.userService.getFullDownline(user._id).subscribe({
      next: (res: any) => {
        this.selectedUserDownline = res;
      },
      error: err => alert(err.error.msg || 'Error loading downline')
    });
  }

  changePassword(userId: string) {
    const newPassword = prompt('Enter new password:');
    if (newPassword) {
      this.userService.changePassword(userId, newPassword).subscribe({
        next: () => alert('Password changed successfully'),
        error: err => alert(err.error.msg || 'Error changing password')
      });
    }
  }
}
