import { Component, signal, computed, inject, ChangeDetectionStrategy } from '@angular/core';
import { toSignal, toObservable } from '@angular/core/rxjs-interop';
import { switchMap, tap } from 'rxjs/operators';
import { UserDataService } from '../../services/user-data.service';
import { User } from '../../models/user.model';

const PAGE_SIZE = 10;

@Component({
  selector: 'app-paginated-table',
  templateUrl: './paginated-table.html',
  styleUrl: './paginated-table.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PaginatedTable {
  private userDataService = inject(UserDataService);

  // Source of truth: the current page number
  currentPage = signal(0);

  isLoading = signal(false);

  // Convert signal to observable, then fetch data reactively
  // private pageData = toSignal(
  //   toObservable(this.currentPage).pipe(
  //     switchMap(page => this.userDataService.getUsers(page))
  //   ),
  //   { initialValue: { results: [], count: 0 } }
  // );

  private pageData = toSignal(
    toObservable(this.currentPage).pipe(
      tap(() => this.isLoading.set(true)),
      switchMap(page => this.userDataService.getUsers(page)),
      tap(() => this.isLoading.set(false))
    ),
    { initialValue: { results: [], count: 0 } }
  );
  // Derived state from reactive data
  users = computed(() => this.pageData()?.results ?? []);
  totalCount = computed(() => this.pageData()?.count ?? 0);

  totalPages = computed(() => {
    const count = this.totalCount();
    return count > 0 ? Math.ceil(count / PAGE_SIZE) : 1;
  });

  isFirstPage = computed(() => this.currentPage() === 0);
  isLastPage = computed(() => this.currentPage() === this.totalPages() - 1);

  // Navigation - just update the signal, reactive pipeline does the rest
  goToFirstPage() {
    if (!this.isFirstPage()) {
      this.currentPage.set(0);
    }
  }

  goToPreviousPage() {
    if (!this.isFirstPage()) {
      this.currentPage.update(p => p - 1);
    }
  }

  goToNextPage() {
    if (!this.isLastPage()) {
      this.currentPage.update(p => p + 1);
    }
  }

  goToLastPage() {
    if (!this.isLastPage()) {
      this.currentPage.set(this.totalPages() - 1);
    }
  }
}
