import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { DashboardLayoutComponent } from './dashboard/dashboard-layout.component';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { 
    path: 'dashboard', 
    component: DashboardLayoutComponent,
    children: [
      // Feature routes will go here, for now it will just show the layout empty router outlet
      // { path: '', component: DashboardHomeComponent }
    ]
  },
  { path: '**', redirectTo: '/login' }
];
