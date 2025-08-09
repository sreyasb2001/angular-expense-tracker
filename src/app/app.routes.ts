import { Routes } from '@angular/router';
import { AddExpenseComponent } from './add-expense/add-expense.component';
import { ExpenseListComponent } from './expense-list/expense-list.component';
import { ReportsComponent } from './reports/reports.component';
import { AuthGuard } from './guards/auth.guard';
import { SignupComponent } from './auth/signup/signup.component';
import { LoginComponent } from './auth/login/login.component';

export const routes: Routes = [
  { path: '', component: AddExpenseComponent },
  { path: 'list', component: ExpenseListComponent },
  { path: 'expenses', component: ExpenseListComponent }, 
  { path: 'reports', canActivate: [AuthGuard],
  loadComponent: () => import('./reports/reports.component').then(m => m.ReportsComponent)
 },
 { path: 'signup', component: SignupComponent },
 { path: 'login', component: LoginComponent},
];


