import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { AuthService } from './auth.service';
import { ApiService } from './api.service';
import { environment } from '../../../environments/environment';

describe('ApiService', () => {
  let service: ApiService;
  let httpMock: HttpTestingController;
  let authService: jasmine.SpyObj<AuthService>;

  beforeEach(() => {
    const authSpy = jasmine.createSpyObj('AuthService', ['getToken']);

    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        ApiService,
        { provide: AuthService, useValue: authSpy }
      ]
    });
    
    service = TestBed.inject(ApiService);
    httpMock = TestBed.inject(HttpTestingController);
    authService = TestBed.inject(AuthService) as jasmine.SpyObj<AuthService>;
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should make GET request with authorization header', () => {
    const mockToken = 'mock-jwt-token';
    const mockResponse = { data: 'test' };
    
    authService.getToken.and.returnValue(mockToken);
    
    service.get('/test').subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${environment.API_BASE_URL}/test`);
    expect(req.request.method).toBe('GET');
    expect(req.request.headers.get('Authorization')).toBe(`Bearer ${mockToken}`);
    expect(req.request.headers.get('Content-Type')).toBe('application/json');
    
    req.flush(mockResponse);
  });

  it('should make POST request with body and authorization header', () => {
    const mockToken = 'mock-jwt-token';
    const mockBody = { name: 'test' };
    const mockResponse = { success: true };
    
    authService.getToken.and.returnValue(mockToken);
    
    service.post('/test', mockBody).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${environment.API_BASE_URL}/test`);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(mockBody);
    expect(req.request.headers.get('Authorization')).toBe(`Bearer ${mockToken}`);
    
    req.flush(mockResponse);
  });

  it('should make PUT request with body and authorization header', () => {
    const mockToken = 'mock-jwt-token';
    const mockBody = { id: 1, name: 'updated' };
    const mockResponse = { success: true };
    
    authService.getToken.and.returnValue(mockToken);
    
    service.put('/test/1', mockBody).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${environment.API_BASE_URL}/test/1`);
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(mockBody);
    expect(req.request.headers.get('Authorization')).toBe(`Bearer ${mockToken}`);
    
    req.flush(mockResponse);
  });

  it('should make DELETE request with authorization header', () => {
    const mockToken = 'mock-jwt-token';
    const mockResponse = { success: true };
    
    authService.getToken.and.returnValue(mockToken);
    
    service.delete('/test/1').subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${environment.API_BASE_URL}/test/1`);
    expect(req.request.method).toBe('DELETE');
    expect(req.request.headers.get('Authorization')).toBe(`Bearer ${mockToken}`);
    
    req.flush(mockResponse);
  });

  it('should make GET request without authorization header when no token', () => {
    authService.getToken.and.returnValue(null);
    
    service.get('/test').subscribe();

    const req = httpMock.expectOne(`${environment.API_BASE_URL}/test`);
    expect(req.request.headers.get('Authorization')).toBeNull();
    expect(req.request.headers.get('Content-Type')).toBe('application/json');
    
    req.flush({});
  });

  it('should include query parameters in GET request', () => {
    const mockToken = 'mock-jwt-token';
    const params = { page: 1, limit: 10, search: 'test' };
    
    authService.getToken.and.returnValue(mockToken);
    
    service.get('/test', params).subscribe();

    const req = httpMock.expectOne(`${environment.API_BASE_URL}/test?page=1&limit=10&search=test`);
    expect(req.request.method).toBe('GET');
    
    req.flush({});
  });
});
