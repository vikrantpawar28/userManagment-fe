import { Component, OnInit } from '@angular/core';
import { WalletService } from '../../../core/services/wallet.service';
import { AuthService } from '../../../core/services/auth.service';
import { UserService } from '../../../core/services/user.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  transactions: any[] = [];
  user: any;
  summary: any[] = [];

  constructor(
    private wallet: WalletService,
    private auth: AuthService,
    private userService: UserService
  ) { }

  ngOnInit() {
    this.auth.user$.subscribe(u => {
      this.user = u;
      if (this.user?.role === 'ADMIN') {
        this.loadSummary();
      }
    });
    this.loadTransactions();
  }

  loadTransactions() {
    this.wallet.statement().subscribe({
      next: (res: any) => {
        this.transactions = res;
      },
      error: err => console.error('Error loading statement', err)
    });
  }

  loadSummary() {
    this.userService.getSummary().subscribe({
      next: (res: any) => {
        this.summary = res;
      },
      error: err => console.error('Error loading summary', err)
    });
  }

  selfRecharge() {
    const amount = prompt('Enter recharge amount:');
    if (amount && !isNaN(Number(amount))) {
      this.userService.selfRecharge(Number(amount)).subscribe({
        next: () => {
          this.auth.refreshUser().subscribe(); // Update local state automatically
          alert('Recharge successful');
        },
        error: err => alert(err.error.msg || 'Error recharging')
      });
    }
  }
}
