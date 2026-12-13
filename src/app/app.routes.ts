import { Routes } from '@angular/router';
import { AlertListComponent } from './components/alert-list/alert-list.component';
import { AlertFormComponent } from './components/alert-form/alert-form.component';
import { AlertDetailComponent } from './components/alert-detail/alert-detail.component';
import { AboutComponent } from './components/about/about.component';

export const routes: Routes = [
  { path: '', redirectTo: 'alerts', pathMatch: 'full' },
  { path: 'alerts', component: AlertListComponent },
  { path: 'alerts/new', component: AlertFormComponent },
  { path: 'alerts/:id', component: AlertDetailComponent },
  { path: 'about', component: AboutComponent },
  { path: '**', redirectTo: 'alerts' },
];