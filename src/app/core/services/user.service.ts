import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  base = 'http://localhost:5000/api/users';

  constructor(private http: HttpClient) { }

  createUser(data: any): Observable<any> {
    return this.http.post(`${this.base}/register`, data);
  }

  getHierarchy(): Observable<any> {
    return this.http.get(`${this.base}/hierarchy`);
  }

  getFullDownline(userId: string): Observable<any> {
    return this.http.get(`${this.base}/hierarchy/${userId}`);
  }

  changePassword(userId: string, newPassword: string): Observable<any> {
    return this.http.post(`${this.base}/change-password`, { userId, newPassword });
  }

  selfRecharge(amount: number): Observable<any> {
    return this.http.post(`${this.base}/self-recharge`, { amount });
  }

  getSummary(): Observable<any> {
    return this.http.get(`${this.base}/summary`);
  }

  getProfile(): Observable<any> {
    return this.http.get(`${this.base}/profile`);
  }
}
