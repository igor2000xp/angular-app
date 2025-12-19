import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { PaginatedTable } from './components/paginated-table/paginated-table';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'about', component: About },
    { path: 'paginated-table', component: PaginatedTable }
];
