import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private BASE_URL = 'http://localhost:5000/api/users'; // Change if your backend URL differs

  constructor(private http: HttpClient) {}

  // Register a new user
  signup(userData: any): Observable<any> {
    return this.http.post(`${this.BASE_URL}/signup`, userData);
  }

  // Log in an existing user
  login(credentials: any): Observable<any> {
    return this.http.post(`${this.BASE_URL}/login`, credentials);
  }

  // Store JWT token
  storeToken(token: string) {
    localStorage.setItem('token', token);
  }

  // Retrieve stored token
  getToken(): string | null {
    return localStorage.getItem('token');
  }

  // Check if user is logged in
  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  // Logout and remove token
  logout() {
    localStorage.removeItem('token');
  }
}

