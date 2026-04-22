import { Component, OnInit } from '@angular/core';
import { WalletService } from '../../../core/services/wallet.service';
import { AuthService } from '../../../core/services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-statement',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './statement.component.html',
  styleUrl: './statement.component.css'
})
export class StatementComponent implements OnInit {
  transactions: any[] = [];
  currentUser: any;

  constructor(
    private wallet: WalletService,
    private auth: AuthService
  ) { }

  ngOnInit() {
    this.currentUser = this.auth.getUser();
    this.loadStatement();
  }

  loadStatement() {
    this.wallet.statement().subscribe({
      next: (res: any) => {
        this.transactions = res;
      },
      error: err => console.error('Error loading statement', err)
    });
  }
}
