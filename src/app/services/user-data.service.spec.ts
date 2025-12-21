import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { UserDataService } from './user-data.service';
import { User } from '../models/user.model';

describe('UserDataService', () => {
  let service: UserDataService;
  let httpMock: HttpTestingController;

  const mockUsers: User[] = [
    { id: 1, firstName: 'John', lastName: 'Doe' },
    { id: 2, firstName: 'Jane', lastName: 'Smith' },
    { id: 3, firstName: 'Bob', lastName: 'Johnson' },
    { id: 4, firstName: 'Alice', lastName: 'Williams' },
    { id: 5, firstName: 'Charlie', lastName: 'Brown' },
    { id: 6, firstName: 'Diana', lastName: 'Davis' },
    { id: 7, firstName: 'Eve', lastName: 'Miller' },
    { id: 8, firstName: 'Frank', lastName: 'Wilson' },
    { id: 9, firstName: 'Grace', lastName: 'Moore' },
    { id: 10, firstName: 'Henry', lastName: 'Taylor' },
    { id: 11, firstName: 'Ivy', lastName: 'Anderson' },
    { id: 12, firstName: 'Jack', lastName: 'Thomas' },
    { id: 13, firstName: 'Kelly', lastName: 'Jackson' }
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(UserDataService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch first page of users', (done) => {
    service.getUsers(0).subscribe(response => {
      expect(response.count).toBe(13);
      expect(response.results.length).toBe(10);
      expect(response.results[0].id).toBe(1);
      expect(response.results[9].id).toBe(10);
      done();
    });

    const req = httpMock.expectOne('/mock-data/users.json');
    expect(req.request.method).toBe('GET');
    req.flush({ users: mockUsers });
  });

  it('should fetch second page of users', (done) => {
    service.getUsers(1).subscribe(response => {
      expect(response.count).toBe(13);
      expect(response.results.length).toBe(3);
      expect(response.results[0].id).toBe(11);
      expect(response.results[2].id).toBe(13);
      done();
    });

    const req = httpMock.expectOne('/mock-data/users.json');
    req.flush({ users: mockUsers });
  });

  it('should return empty results for page beyond total pages', (done) => {
    service.getUsers(5).subscribe(response => {
      expect(response.count).toBe(13);
      expect(response.results.length).toBe(0);
      done();
    });

    const req = httpMock.expectOne('/mock-data/users.json');
    req.flush({ users: mockUsers });
  });

  it('should handle page size of 10', (done) => {
    const exactTenUsers = mockUsers.slice(0, 10);

    service.getUsers(0).subscribe(response => {
      expect(response.count).toBe(10);
      expect(response.results.length).toBe(10);
      done();
    });

    const req = httpMock.expectOne('/mock-data/users.json');
    req.flush({ users: exactTenUsers });
  });
});
