import { Component, OnInit } from '@angular/core';
import { WalletService } from '../../../core/services/wallet.service';
import { UserService } from '../../../core/services/user.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/services/auth.service';


@Component({
  selector: 'app-transfer',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './transfer.component.html',
  styleUrl: './transfer.component.css'
})
export class TransferComponent implements OnInit {
  data = { receiverId: '', amount: 0 };
  users: any[] = [];

  constructor(
    private wallet: WalletService,
    private userService: UserService,
    private auth: AuthService
  ) { }

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    const user = this.auth.getUser();
    if (user?.role === 'ADMIN') {
      // Admin can transfer to ANY user
      this.userService.getSummary().subscribe({
        next: (res: any) => {
          this.users = res.filter((u: any) => u._id !== user.id); // Can't transfer to self
        },
        error: err => console.error('Error loading summary', err)
      });
    } else {
      // Owner/User can only transfer to next-level
      this.userService.getHierarchy().subscribe({
        next: (res: any) => {
          this.users = res;
        },
        error: err => console.error('Error loading users', err)
      });
    }
  }

  send() {
    if (this.data.amount <= 0) {
      alert('Please enter a valid amount');
      return;
    }
    this.wallet.transfer(this.data).subscribe({
      next: () => {
        this.auth.refreshUser().subscribe(); // Update local balance
        alert('Transfer successful');
        this.data.amount = 0;
        this.data.receiverId = '';
        this.loadUsers(); // Refresh the list to see updated balances of recipients
      },
      error: err => alert(err.error.msg || 'Transfer failed')
    });
  }
}
