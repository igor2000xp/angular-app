import { Component, signal, computed, OnInit, inject, DestroyRef, ChangeDetectionStrategy } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { UserDataService } from '../../services/user-data.service';
import { User, UserPageResponse } from '../../models/user.model';

const PAGE_SIZE = 10;

@Component({
  selector: 'app-paginated-table',
  templateUrl: './paginated-table.html',
  styleUrl: './paginated-table.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PaginatedTable implements OnInit {
  private userDataService = inject(UserDataService);
  private destroyRef = inject(DestroyRef);

  // State signals
  currentPage = signal(0);
  users = signal<User[]>([]);
  totalCount = signal(0);
  isLoading = signal(false);

  // Computed signals
  totalPages = computed(() => {
    const count = this.totalCount();
    return count > 0 ? Math.ceil(count / PAGE_SIZE) : 1;
  });

  isFirstPage = computed(() => this.currentPage() === 0);

  isLastPage = computed(() => {
    const pages = this.totalPages();
    return this.currentPage() === pages - 1;
  });

  ngOnInit() {
    this.loadPage(0);
  }

  // Navigation methods
  goToFirstPage() {
    if (!this.isFirstPage() && !this.isLoading()) {
      this.loadPage(0);
    }
  }

  goToPreviousPage() {
    if (!this.isFirstPage() && !this.isLoading()) {
      this.loadPage(this.currentPage() - 1);
    }
  }

  goToNextPage() {
    if (!this.isLastPage() && !this.isLoading()) {
      this.loadPage(this.currentPage() + 1);
    }
  }

  goToLastPage() {
    if (!this.isLastPage() && !this.isLoading()) {
      this.loadPage(this.totalPages() - 1);
    }
  }

  private loadPage(page: number) {
    this.isLoading.set(true);
    this.userDataService
      .getUsers(page)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response: UserPageResponse) => {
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
