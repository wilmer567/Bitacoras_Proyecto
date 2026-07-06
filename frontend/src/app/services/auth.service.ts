import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // TODO: Replace with actual Django API URL
  private apiUrl = 'http://localhost:8000/api';

  constructor(private http: HttpClient) {}

  login(credentials: any): Observable<any> {
    // Mock login implementation for now
    // In production, this would be: return this.http.post(`${this.apiUrl}/login`, credentials);
    return of({ token: 'mock-jwt-token-12345', user: { name: 'Admin User' } }).pipe(
      delay(800) // simulate network latency
    );
  }

  logout(): void {
    // Implement token removal and API logout here
    console.log('Logged out');
  }

  isAuthenticated(): boolean {
    // Mock check
    return true; 
  }
}
