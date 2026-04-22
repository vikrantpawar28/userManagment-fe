import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class WalletService {
  base = 'http://localhost:5000/api/wallet';

  constructor(private http: HttpClient) { }
  transfer(data: any) {
    return this.http.post(`${this.base}/transfer`, data);
  }

  statement() {
    return this.http.get(`${this.base}/statement`);
  }
}
