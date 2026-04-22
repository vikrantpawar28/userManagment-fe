import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

import { LoginComponent } from './modules/auth/login/login.component';
import { RegisterComponent } from './modules/auth/register/register.component';
import { DashboardComponent } from './modules/dashboard/dashboard/dashboard.component';
import { TransferComponent } from './modules/wallet/transfer/transfer.component';
import { StatementComponent } from './modules/wallet/statement/statement.component';
import { CreateUserComponent } from './modules/user/create-user/create-user.component';
import { HierarchyComponent } from './modules/user/hierarchy/hierarchy.component';

export const routes: Routes = [


   { path: '', component: LoginComponent },
   { path: 'register', component: RegisterComponent },

  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [authGuard]
  },

  {
    path: 'transfer',
    component: TransferComponent,
    canActivate: [authGuard]
  },

  {
    path: 'statement',
    component: StatementComponent,
    canActivate: [authGuard]
  },

  {
    path: 'create-user',
    component: CreateUserComponent,
    canActivate: [authGuard]
  },

  {
    path: 'hierarchy',
    component: HierarchyComponent,
    canActivate: [authGuard]
  },

  { path: '**', redirectTo: '' }
];
