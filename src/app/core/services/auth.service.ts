import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/operators';
import { BehaviorSubject, Observable } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly API_URL = 'http://localhost:5000/api';
  private readonly AUTH_URL = `${this.API_URL}/auth`;

  private userSubject = new BehaviorSubject<any>(this.getUserFromStorage());
  public user$ = this.userSubject.asObservable();


  constructor(private http: HttpClient) { }

  private getUserFromStorage() {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }

  login(data: any) {
    return this.http.post(`${this.AUTH_URL}/login`, data).pipe(
      tap((res: any) => {
        if (res && res.user) {
          localStorage.setItem('user', JSON.stringify(res.user));
          this.userSubject.next(res.user);
        }
      })
    );
  }

  getCaptcha() {
    return this.http.get(`${this.AUTH_URL}/captcha`, { responseType: 'text' });
  }

  register(data: any) {
    return this.http.post(`${this.AUTH_URL}/register`, data);
  }

  logout() {
    localStorage.removeItem('user');
    this.userSubject.next(null);
    return this.http.post(`${this.AUTH_URL}/logout`, {});
  }

  refreshToken(): Observable<any> {
    return this.http.post(`${this.AUTH_URL}/refresh`, {}).pipe(
      tap(() => {
        // Token is updated in cookies by backend
      })
    );
  }

  getUser() {
    return this.userSubject.value;
  }

  isLoggedIn(): boolean {
    return !!this.userSubject.value;
  }

  refreshUser() {
    return this.http.get(`${this.AUTH_URL}/profile`).pipe(
      tap((user: any) => {
        if (user) {
          localStorage.setItem('user', JSON.stringify(user));
          this.userSubject.next(user);
        }
      })
    );
  }
}
