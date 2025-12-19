---
name: Paginated Table Component
overview: Implement a modern Angular 21 standalone component with a paginated table using signals for state management, new control flow syntax, and local JSON mock data.
todos:
  - id: create-types
    content: Create User and UserPageResponse interfaces in models/user.model.ts
    status: pending
  - id: create-mock-data
    content: Generate users.json with 50+ records in assets/mock-data/
    status: pending
  - id: create-service
    content: Create UserDataService with pagination logic using inject(HttpClient)
    status: pending
  - id: create-component
    content: Generate PaginatedTable component with signals for state management
    status: pending
  - id: implement-template
    content: Build template with @for control flow and pagination buttons
    status: pending
  - id: add-styling
    content: Create responsive SCSS for table and pagination
    status: pending
  - id: add-routing
    content: Add component route to app.routes.ts
    status: pending
  - id: write-tests
    content: Implement unit tests for component and service
    status: pending
  - id: accessibility-audit
    content: Run AXE checks and ensure WCAG AA compliance
    status: pending
---

# Implementation Plan: Paginated Table Component with Modern Angular 21

## Architecture Overview

We'll create a standalone component that demonstrates modern Angular patterns:

```mermaid
flowchart TD
    Component[PaginatedTableComponent]
    Service[UserDataService]
    MockData[assets/mock-data/users.json]
    
    Component -->|inject| Service
    Service -->|HttpClient.get| MockData
    
    subgraph ComponentState[Component State - Signals]
        currentPage[currentPage: signal]
        users[users: signal]
        totalCount[totalCount: signal]
        isLoading[isLoading: signal]
        totalPages[totalPages: computed]
        isFirstPage[isFirstPage: computed]
        isLastPage[isLastPage: computed]
    end
    
    Component --> ComponentState
```



### Key Technologies & Patterns

- **Standalone Component**: No NgModule required (Angular 21 default)
- **Signals**: Reactive state management with `signal()` and `computed()`
- **Modern Control Flow**: `@if` and `@for` syntax
- **OnPush Change Detection**: Automatic with signals
- **HttpClient**: For data fetching
- **Type Safety**: Strong TypeScript interfaces

## Implementation Steps

### 1. Create Type Definitions

Create [`src/app/models/user.model.ts`](src/app/models/user.model.ts):

```typescript
export interface User {
  id: number;
  firstName: string;
  lastName: string;
}

export interface UserPageResponse {
  count: number;
  results: User[];
}
```



### 2. Generate Mock Data File

Create [`src/assets/mock-data/users.json`](src/assets/mock-data/users.json) with 50+ user records to test pagination properly. Structure:

```json
{
  "users": [
    { "id": 1, "firstName": "David", "lastName": "Wallace" },
    // ... 50+ records total
  ]
}
```

The data service will slice this array to simulate paginated API responses.

### 3. Create Data Service

Generate service: `ng generate service services/user-data`File: [`src/app/services/user-data.service.ts`](src/app/services/user-data.service.ts)**Key features:**

- Use `inject(HttpClient)` instead of constructor injection
- `providedIn: 'root'` for singleton pattern
- Method: `getUsers(page: number): Observable<UserPageResponse>`
- Simulate API behavior: fetch full dataset, calculate pagination locally
- Page size constant: `PAGE_SIZE = 10`
- Handle edge case: empty results when page exceeds total pages

**Implementation approach:**

```typescript
getUsers(page: number): Observable<UserPageResponse> {
  return this.http.get<{users: User[]}>('/assets/mock-data/users.json').pipe(
    map(data => {
      const startIndex = page * PAGE_SIZE;
      const endIndex = startIndex + PAGE_SIZE;
      return {
        count: data.users.length,
        results: data.users.slice(startIndex, endIndex)
      };
    })
  );
}
```



### 4. Create Component Structure

Generate component: `ng generate component components/paginated-table`Files to create:

- [`src/app/components/paginated-table/paginated-table.ts`](src/app/components/paginated-table/paginated-table.ts)
- [`src/app/components/paginated-table/paginated-table.html`](src/app/components/paginated-table/paginated-table.html)
- [`src/app/components/paginated-table/paginated-table.scss`](src/app/components/paginated-table/paginated-table.scss)
- [`src/app/components/paginated-table/paginated-table.spec.ts`](src/app/components/paginated-table/paginated-table.spec.ts)

### 5. Implement Component Logic

**Component structure** ([`paginated-table.ts`](src/app/components/paginated-table/paginated-table.ts)):

```typescript
@Component({
  selector: 'app-paginated-table',
  templateUrl: './paginated-table.html',
  styleUrl: './paginated-table.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PaginatedTable implements OnInit {
  private userDataService = inject(UserDataService);
  
  // State signals
  currentPage = signal(0);
  users = signal<User[]>([]);
  totalCount = signal(0);
  isLoading = signal(false);
  
  // Computed signals
  totalPages = computed(() => 
    Math.ceil(this.totalCount() / PAGE_SIZE)
  );
  isFirstPage = computed(() => this.currentPage() === 0);
  isLastPage = computed(() => 
    this.currentPage() === this.totalPages() - 1
  );
  
  ngOnInit() {
    this.loadPage(0);
  }
  
  // Navigation methods
  goToFirstPage() { this.loadPage(0); }
  goToPreviousPage() { this.loadPage(this.currentPage() - 1); }
  goToNextPage() { this.loadPage(this.currentPage() + 1); }
  goToLastPage() { this.loadPage(this.totalPages() - 1); }
  
  private loadPage(page: number) {
    this.isLoading.set(true);
    this.userDataService.getUsers(page).subscribe({
      next: (response) => {
        this.users.set(response.results);
        this.totalCount.set(response.count);
        this.currentPage.set(page);
        this.isLoading.set(false);
      },
      error: () => {
        this.isLoading.set(false);
      }
    });
  }
}
```



### 6. Implement Template

Template structure ([`paginated-table.html`](src/app/components/paginated-table/paginated-table.html)):**Table section:**

```html
<table class="table">
  <thead>
    <tr>
      <th>ID</th>
      <th>First Name</th>
      <th>Last Name</th>
    </tr>
  </thead>
  <tbody>
    @for (user of users(); track user.id) {
      <tr>
        <td>{{ user.id }}</td>
        <td>{{ user.firstName }}</td>
        <td>{{ user.lastName }}</td>
      </tr>
    }
  </tbody>
</table>
```

**Pagination section:**

```html
<div class="pagination">
  <button 
    class="first-page-btn"
    (click)="goToFirstPage()"
    [disabled]="isFirstPage() || isLoading()">
    first
  </button>
  <!-- similar for other buttons -->
</div>
```

**Key template features:**

- Use `@for` with `track user.id` for optimal performance
- Property binding `[disabled]` combines computed signals with `||`
- No arrow functions in template (Angular 21 restriction)

### 7. Add Styling

Basic responsive styling ([`paginated-table.scss`](src/app/components/paginated-table/paginated-table.scss)):

```scss
:host {
  display: block;
  padding: 1rem;
}

.table {
  width: 100%;
  border-collapse: collapse;
  
  th, td {
    padding: 0.75rem;
    text-align: left;
    border-bottom: 1px solid #ddd;
  }
}

.pagination {
  display: flex;
  gap: 0.5rem;
  margin-top: 1rem;
  
  button {
    padding: 0.5rem 1rem;
    
    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  }
}
```



### 8. Add Route

Update [`src/app/app.routes.ts`](src/app/app.routes.ts):

```typescript
import { PaginatedTable } from './components/paginated-table/paginated-table';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'about', component: About },
  { path: 'paginated-table', component: PaginatedTable }
];
```

Or add it to an existing page as a child component.

### 9. Add Navigation Link

Update the main navigation to include a link to the new component.

## Key Considerations

### State Management with Signals

- **Reactive by default**: Signals automatically trigger change detection
- **Computed efficiency**: `totalPages`, `isFirstPage`, `isLastPage` only recalculate when dependencies change
- **No manual change detection**: OnPush works automatically with signals

### Performance Optimizations

- **Track function**: `track user.id` in `@for` ensures efficient DOM updates
- **OnPush change detection**: Minimizes unnecessary checks
- **Subscription management**: Consider using `takeUntilDestroyed()` or async pipe if refactoring to observable-based state

### Accessibility

- **Semantic HTML**: Use proper `<table>`, `<thead>`, `<tbody>` elements
- **Button states**: `disabled` attribute properly managed for screen readers
- **ARIA labels**: Consider adding `aria-label` to pagination buttons for clarity
- **Focus management**: Ensure keyboard navigation works properly

### Type Safety

- Strong typing throughout with `User` and `UserPageResponse` interfaces
- No `any` types
- Leverage TypeScript's type inference where appropriate

## Testing Strategy

### Unit Tests ([`paginated-table.spec.ts`](src/app/components/paginated-table/paginated-table.spec.ts))

**Component tests:**

1. **Initial state**: Verify component loads first page on init
2. **Signal updates**: Test that signals update correctly after data fetch
3. **Computed signals**: Verify `totalPages`, `isFirstPage`, `isLastPage` calculations
4. **Navigation methods**: Test each pagination method calls `loadPage` with correct page number
5. **Button state**: Verify buttons are disabled in correct scenarios
6. **Loading state**: Confirm `isLoading` signal toggles correctly

**Service tests:**

1. **Data fetching**: Mock HttpClient, verify correct data slicing
2. **Pagination logic**: Test edge cases (first page, last page, empty results)
3. **Page size**: Verify PAGE_SIZE constant is respected

**Test setup:**

```typescript
TestBed.configureTestingModule({
  imports: [PaginatedTable],
  providers: [
    provideHttpClient(),
    provideHttpClientTesting()
  ]
});
```



### Integration Tests

1. **Full user flow**: Load component → navigate pages → verify data updates
2. **Button interactions**: Click each button, verify correct API calls
3. **Empty state**: Test behavior when no data available
4. **Loading states**: Verify buttons disabled during loading

### Manual Testing Checklist

- [ ] First page loads automatically
- [ ] All navigation buttons work correctly
- [ ] Buttons disable at boundaries (first/last page)
- [ ] Buttons disable during loading
- [ ] Table displays exactly 10 rows (except last page)
- [ ] Last page shows remaining records
- [ ] No console errors
- [ ] Responsive layout works on mobile

## Potential Challenges

### 1. Mock Data Simulation

**Challenge**: Simulating server-side pagination with local JSON file**Solution**: Load entire dataset in service, slice array to simulate pages. This mimics API behavior while using local data.

### 2. Signal Effect Timing

**Challenge**: Ensuring signals update in correct order to prevent UI flicker**Solution**: Use single `loadPage()` method that updates all signals in sequence. Set loading state first, then update data.

### 3. Computed Signal Dependencies

**Challenge**: `totalPages` depends on `totalCount` which updates asynchronously**Solution**: Initialize `totalCount` to 0, computed signal will recalculate automatically when count updates from API.

### 4. Last Page Calculation

**Challenge**: Determining last page index before data is loaded**Solution**: Use computed `totalPages()` signal, calculate as `totalPages() - 1`. Handle edge case where totalPages is 0.

### 5. Accessibility Compliance

**Challenge**: Ensuring pagination is keyboard-accessible and screen reader friendly**Solution**:

- Use semantic `<button>` elements (not divs)
- Add `aria-label` with context: "Navigate to first page"
- Manage focus after page changes
- Announce page changes to screen readers using `aria-live` region

### 6. Observable Cleanup

**Challenge**: Preventing memory leaks from subscriptions**Solution**: Options:

1. Use `takeUntilDestroyed()` operator (Angular 16+)
2. Convert to signal-based approach with `toSignal()`
3. Store subscription and unsubscribe in `ngOnDestroy`

**Recommended approach:**

```typescript
private destroyRef = inject(DestroyRef);

private loadPage(page: number) {
  this.userDataService.getUsers(page)
    .pipe(takeUntilDestroyed(this.destroyRef))
    .subscribe(/* ... */);
}
```



## Success Criteria

- ✅ Table displays user data with ID, First Name, Last Name columns
- ✅ Pagination shows 10 records per page
- ✅ All four navigation buttons function correctly
- ✅ Buttons disable appropriately at boundaries and during loading
- ✅ Component uses signals for state management
- ✅ Template uses modern `@for` control flow
- ✅ OnPush change detection enabled
- ✅ All unit tests pass
- ✅ Accessibility checks pass (AXE, WCAG AA)