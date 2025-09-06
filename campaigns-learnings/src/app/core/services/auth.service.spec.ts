import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { AuthService, User } from './auth.service';
import { ApiService } from './api.service';

describe('AuthService', () => {
  let service: AuthService;
  let apiService: jasmine.SpyObj<ApiService>;

  beforeEach(() => {
    const apiSpy = jasmine.createSpyObj('ApiService', ['post']);

    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        AuthService,
        { provide: ApiService, useValue: apiSpy }
      ]
    });
    
    service = TestBed.inject(AuthService);
    apiService = TestBed.inject(ApiService) as jasmine.SpyObj<ApiService>;
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return false for isAuthenticated when no token', () => {
    spyOn(service, 'getToken').and.returnValue(null);
    expect(service.isAuthenticated()).toBeFalse();
  });

  it('should return true for isAuthenticated when token exists', () => {
    spyOn(service, 'getToken').and.returnValue('mock-token');
    spyOn(service, 'currentUser', 'get').and.returnValue({} as User);
    expect(service.isAuthenticated()).toBeTrue();
  });

  it('should return true for isAdmin when user role is admin', () => {
    const mockUser: User = {
      id: '1',
      name: 'Admin User',
      email: 'admin@example.com',
      role: 'admin',
      createdAt: '2024-01-01T00:00:00Z'
    };
    spyOn(service, 'currentUser', 'get').and.returnValue(mockUser);
    expect(service.isAdmin()).toBeTrue();
  });

  it('should return false for isAdmin when user role is not admin', () => {
    const mockUser: User = {
      id: '2',
      name: 'Regular User',
      email: 'user@example.com',
      role: 'member',
      createdAt: '2024-01-01T00:00:00Z'
    };
    spyOn(service, 'currentUser', 'get').and.returnValue(mockUser);
    expect(service.isAdmin()).toBeFalse();
  });

  it('should logout and clear user data', () => {
    spyOn(localStorage, 'removeItem');
    spyOn(service['currentUserSubject'], 'next');
    
    service.logout();
    
    expect(localStorage.removeItem).toHaveBeenCalledWith('jwt');
    expect(localStorage.removeItem).toHaveBeenCalledWith('user');
    expect(service['currentUserSubject'].next).toHaveBeenCalledWith(null);
  });

  it('should set user and token', () => {
    const mockUser: User = {
      id: '1',
      name: 'Test User',
      email: 'test@example.com',
      role: 'member',
      createdAt: '2024-01-01T00:00:00Z'
    };
    const mockToken = 'mock-jwt-token';
    
    spyOn(localStorage, 'setItem');
    spyOn(service['currentUserSubject'], 'next');
    
    service.setUser(mockUser, mockToken);
    
    expect(localStorage.setItem).toHaveBeenCalledWith('jwt', mockToken);
    expect(localStorage.setItem).toHaveBeenCalledWith('user', JSON.stringify(mockUser));
    expect(service['currentUserSubject'].next).toHaveBeenCalledWith(mockUser);
  });
});
