import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private base = environment.API_BASE_URL;

  constructor(
    private http: HttpClient,
    private auth: AuthService
  ) {}

  private getHeaders(): HttpHeaders {
    const token = this.auth.getToken();
    let headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    if (token) {
      headers = headers.set('Authorization', `Bearer ${token}`);
    }
    return headers;
  }

  get<T>(path: string, params?: any): Observable<T> {
    if (environment.MOCK_API) {
      return this.mockRequest<T>('GET', path, params);
    }
    
    const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
    return this.http.get<T>(`${this.base}${path}`, { 
      params: httpParams, 
      headers: this.getHeaders() 
    });
  }

  post<T>(path: string, body: any): Observable<T> {
    if (environment.MOCK_API) {
      return this.mockRequest<T>('POST', path, body);
    }
    
    return this.http.post<T>(`${this.base}${path}`, body, { 
      headers: this.getHeaders() 
    });
  }

  put<T>(path: string, body: any): Observable<T> {
    if (environment.MOCK_API) {
      return this.mockRequest<T>('PUT', path, body);
    }
    
    return this.http.put<T>(`${this.base}${path}`, body, { 
      headers: this.getHeaders() 
    });
  }

  delete<T>(path: string): Observable<T> {
    if (environment.MOCK_API) {
      return this.mockRequest<T>('DELETE', path);
    }
    
    return this.http.delete<T>(`${this.base}${path}`, { 
      headers: this.getHeaders() 
    });
  }

  private mockRequest<T>(method: string, path: string, data?: any): Observable<T> {
    // Simple mock implementation
    console.log(`Mock ${method} ${path}`, data);
    
    // Simulate network delay
    return new Observable(observer => {
      setTimeout(() => {
        let response: any;
        
        if (path.includes('/auth/login')) {
          response = { token: 'mock-jwt-token', user: { id: '1', name: 'John Admin', email: 'admin@example.com', role: 'admin' } };
        } else if (path.includes('/users/')) {
          if (path.endsWith('/users')) {
            response = {
              data: [
                { id: '1', name: 'John Admin', email: 'admin@example.com', role: 'admin', avatarUrl: 'https://via.placeholder.com/40', createdAt: '2024-01-01T00:00:00Z' },
                { id: '2', name: 'Jane Manager', email: 'jane@example.com', role: 'manager', avatarUrl: 'https://via.placeholder.com/40', createdAt: '2024-01-02T00:00:00Z' },
                { id: '3', name: 'Bob Member', email: 'bob@example.com', role: 'member', avatarUrl: 'https://via.placeholder.com/40', createdAt: '2024-01-03T00:00:00Z' }
              ],
              meta: { total: 3, page: 1, limit: 20 }
            };
          } else {
            response = { id: '1', name: 'John Admin', email: 'admin@example.com', role: 'admin', avatarUrl: 'https://via.placeholder.com/40', createdAt: '2024-01-01T00:00:00Z' };
          }
        } else if (path.includes('/campaigns') && method === 'GET') {
          if (path.endsWith('/campaigns')) {
            response = { 
              data: [
                { id: '1', name: 'Q1 Marketing Campaign', description: 'Marketing campaign for Q1 2024', userId: '1', isActive: true, createdAt: '2024-01-01T00:00:00Z' },
                { id: '2', name: 'Product Launch', description: 'New product launch campaign', userId: '1', isActive: true, createdAt: '2024-01-15T00:00:00Z' },
                { id: '3', name: 'Customer Retention', description: 'Customer retention and loyalty program', userId: '1', isActive: false, createdAt: '2024-02-01T00:00:00Z' }
              ], 
              meta: { total: 3, page: 1, limit: 20 } 
            };
          } else {
            response = { id: '1', name: 'Mock Campaign', description: 'Mock description', userId: '1', isActive: true, createdAt: '2024-01-01T00:00:00Z' };
          }
        } else if (path.includes('/learnings/') && method === 'GET') {
          response = { data: [], meta: { total: 0, page: 1, limit: 20 } };
        } else {
          response = { success: true };
        }
        
        observer.next(response);
        observer.complete();
      }, 300);
    });
  }
}
