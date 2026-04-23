import { Routes } from '@angular/router';
import { BankComponent } from './bank/bank.component';

export const routes: Routes = [
  { path: 'bank', component: BankComponent },
  { path: '', redirectTo: 'bank', pathMatch: 'full' },
];