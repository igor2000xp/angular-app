import { Component, signal, computed, inject, effect, ChangeDetectionStrategy } from '@angular/core';
import { UserDataService } from '../../services/user-data.service';
import { environment } from '../../../environments/environment';
import { UserTable } from '../user-table/user-table';

@Component({
  selector: 'app-paginated-table',
  templateUrl: './paginated-table.html',
  styleUrl: './paginated-table.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [UserTable]
})
export class PaginatedTable {
  private userDataService = inject(UserDataService);

  // Source of truth: the current page number
  currentPage = signal(0);

  // Get signals directly from the service
  isLoading = this.userDataService.isLoading;
  private pageData = this.userDataService.pageData;

  // Effect to load data when page changes
  constructor() {
    effect(() => {
      const page = this.currentPage();
      this.userDataService.setPage(page);
    });
  }

  // Derived state from service signals
  users = computed(() => this.pageData()?.results ?? []);
  totalCount = computed(() => this.pageData()?.count ?? 0);

  totalPages = computed(() => {
    const count = this.totalCount();
    return count > 0 ? Math.ceil(count / environment.pageSize) : 1;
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
