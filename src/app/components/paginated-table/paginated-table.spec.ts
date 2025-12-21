import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { PaginatedTable } from './paginated-table';
import { UserDataService } from '../../services/user-data.service';
import { User } from '../../models/user.model';

describe('PaginatedTable', () => {
  let component: PaginatedTable;
  let fixture: ComponentFixture<PaginatedTable>;
  let httpMock: HttpTestingController;

  const mockUsers: User[] = Array.from({ length: 53 }, (_, i) => ({
    id: i + 1,
    firstName: `FirstName${i + 1}`,
    lastName: `LastName${i + 1}`
  }));

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaginatedTable],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        UserDataService
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(PaginatedTable);
    component = fixture.componentInstance;
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load first page on init', () => {
    fixture.detectChanges();

    const req = httpMock.expectOne('/mock-data/users.json');
    expect(req.request.method).toBe('GET');
    req.flush({ users: mockUsers });

    expect(component.currentPage()).toBe(0);
    expect(component.users().length).toBe(10);
    expect(component.totalCount()).toBe(53);
    expect(component.isLoading()).toBe(false);
  });

  it('should calculate total pages correctly', () => {
    fixture.detectChanges();

    const req = httpMock.expectOne('/mock-data/users.json');
    req.flush({ users: mockUsers });

    expect(component.totalPages()).toBe(6); // 53 users / 10 per page = 6 pages
  });

  it('should update isFirstPage computed signal', () => {
    fixture.detectChanges();

    const req = httpMock.expectOne('/mock-data/users.json');
    req.flush({ users: mockUsers });

    expect(component.isFirstPage()).toBe(true);

    component.goToNextPage();
    const req2 = httpMock.expectOne('/mock-data/users.json');
    req2.flush({ users: mockUsers });

    expect(component.isFirstPage()).toBe(false);
  });

  it('should update isLastPage computed signal', () => {
    fixture.detectChanges();

    const req = httpMock.expectOne('/mock-data/users.json');
    req.flush({ users: mockUsers });

    expect(component.isLastPage()).toBe(false);

    component.goToLastPage();
    const req2 = httpMock.expectOne('/mock-data/users.json');
    req2.flush({ users: mockUsers });

    expect(component.isLastPage()).toBe(true);
  });

  it('should navigate to next page', () => {
    fixture.detectChanges();

    const req = httpMock.expectOne('/mock-data/users.json');
    req.flush({ users: mockUsers });

    expect(component.currentPage()).toBe(0);

    component.goToNextPage();
    const req2 = httpMock.expectOne('/mock-data/users.json');
    req2.flush({ users: mockUsers });

    expect(component.currentPage()).toBe(1);
    expect(component.users()[0].id).toBe(11);
  });

  it('should navigate to previous page', () => {
    fixture.detectChanges();

    const req = httpMock.expectOne('/mock-data/users.json');
    req.flush({ users: mockUsers });

    component.goToNextPage();
    const req2 = httpMock.expectOne('/mock-data/users.json');
    req2.flush({ users: mockUsers });

    expect(component.currentPage()).toBe(1);

    component.goToPreviousPage();
    const req3 = httpMock.expectOne('/mock-data/users.json');
    req3.flush({ users: mockUsers });

    expect(component.currentPage()).toBe(0);
  });

  it('should navigate to first page', () => {
    fixture.detectChanges();

    const req = httpMock.expectOne('/mock-data/users.json');
    req.flush({ users: mockUsers });

    component.goToNextPage();
    const req2 = httpMock.expectOne('/mock-data/users.json');
    req2.flush({ users: mockUsers });

    expect(component.currentPage()).toBe(1);

    component.goToFirstPage();
    const req3 = httpMock.expectOne('/mock-data/users.json');
    req3.flush({ users: mockUsers });

    expect(component.currentPage()).toBe(0);
  });

  it('should navigate to last page', () => {
    fixture.detectChanges();

    const req = httpMock.expectOne('/mock-data/users.json');
    req.flush({ users: mockUsers });

    component.goToLastPage();
    const req2 = httpMock.expectOne('/mock-data/users.json');
    req2.flush({ users: mockUsers });

    expect(component.currentPage()).toBe(5);
    expect(component.users().length).toBe(3); // Last page has only 3 users
  });

  it('should set loading state while fetching data', () => {
    fixture.detectChanges();

    expect(component.isLoading()).toBe(true);

    const req = httpMock.expectOne('/mock-data/users.json');
    req.flush({ users: mockUsers });

    expect(component.isLoading()).toBe(false);
  });

  it('should disable navigation when loading', () => {
    component.isLoading.set(true);

    const initialPage = component.currentPage();
    component.goToNextPage();

    expect(component.currentPage()).toBe(initialPage);
  });

  it('should not navigate past first page', () => {
    fixture.detectChanges();

    const req = httpMock.expectOne('/mock-data/users.json');
    req.flush({ users: mockUsers });

    expect(component.currentPage()).toBe(0);

    component.goToPreviousPage();

    expect(component.currentPage()).toBe(0);
  });

  it('should not navigate past last page', () => {
    fixture.detectChanges();

    const req = httpMock.expectOne('/mock-data/users.json');
    req.flush({ users: mockUsers });

    component.goToLastPage();
    const req2 = httpMock.expectOne('/mock-data/users.json');
    req2.flush({ users: mockUsers });

    const lastPage = component.currentPage();

    component.goToNextPage();

    expect(component.currentPage()).toBe(lastPage);
  });

  it('should handle error while loading data', () => {
    fixture.detectChanges();

    const req = httpMock.expectOne('/mock-data/users.json');
    req.error(new ProgressEvent('error'));

    expect(component.isLoading()).toBe(false);
  });

  it('should render table with correct data', () => {
    fixture.detectChanges();

    const req = httpMock.expectOne('/mock-data/users.json');
    req.flush({ users: mockUsers });

    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const rows = compiled.querySelectorAll('tbody tr');

    expect(rows.length).toBe(10);

    const firstRowCells = rows[0].querySelectorAll('td');
    expect(firstRowCells[0].textContent?.trim()).toBe('1');
    expect(firstRowCells[1].textContent?.trim()).toBe('FirstName1');
    expect(firstRowCells[2].textContent?.trim()).toBe('LastName1');
  });

  it('should render pagination buttons', () => {
    fixture.detectChanges();

    const req = httpMock.expectOne('/mock-data/users.json');
    req.flush({ users: mockUsers });

    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const buttons = compiled.querySelectorAll('.pagination button');

    expect(buttons.length).toBe(4);
    expect(buttons[0].textContent?.trim()).toBe('first');
    expect(buttons[1].textContent?.trim()).toBe('previous');
    expect(buttons[2].textContent?.trim()).toBe('next');
    expect(buttons[3].textContent?.trim()).toBe('last');
  });

  it('should disable first and previous buttons on first page', () => {
    fixture.detectChanges();

    const req = httpMock.expectOne('/mock-data/users.json');
    req.flush({ users: mockUsers });

    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const firstBtn = compiled.querySelector('.first-page-btn') as HTMLButtonElement;
    const previousBtn = compiled.querySelector('.previous-page-btn') as HTMLButtonElement;

    expect(firstBtn.disabled).toBe(true);
    expect(previousBtn.disabled).toBe(true);
  });

  it('should disable next and last buttons on last page', () => {
    fixture.detectChanges();

    const req = httpMock.expectOne('/mock-data/users.json');
    req.flush({ users: mockUsers });

    component.goToLastPage();
    const req2 = httpMock.expectOne('/mock-data/users.json');
    req2.flush({ users: mockUsers });

    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const nextBtn = compiled.querySelector('.next-page-btn') as HTMLButtonElement;
    const lastBtn = compiled.querySelector('.last-page-btn') as HTMLButtonElement;

    expect(nextBtn.disabled).toBe(true);
    expect(lastBtn.disabled).toBe(true);
  });

  it('should display page information', () => {
    fixture.detectChanges();

    const req = httpMock.expectOne('/mock-data/users.json');
    req.flush({ users: mockUsers });

    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const pageInfo = compiled.querySelector('.page-info');

    expect(pageInfo?.textContent).toContain('Page 1 of 6');
    expect(pageInfo?.textContent).toContain('53 total users');
  });
});
