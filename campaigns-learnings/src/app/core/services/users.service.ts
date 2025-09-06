import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  avatarUrl?: string;
  createdAt: string;
  isActive?: boolean;
}

export interface UpdateUserRequest {
  name?: string;
  email?: string;
  role?: string;
  avatarUrl?: string;
}

@Injectable({
  providedIn: 'root'
})
export class UsersService {
  constructor(private api: ApiService) {}

  getUser(userId: string): Observable<User> {
    return this.api.get<User>(`/api/users/${userId}`);
  }

  updateUser(userId: string, user: UpdateUserRequest): Observable<User> {
    return this.api.put<User>(`/api/users/${userId}`, user);
  }
}
