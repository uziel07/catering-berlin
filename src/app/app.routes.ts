import { Routes } from '@angular/router';
import { HomePage } from './pages/home/home';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: HomePage },
  { path: 'menu', loadComponent: () => import('./pages/menu/menu').then((c) => c.MenuPage) },
  { path: 'about', loadComponent: () => import('./pages/about/about').then((c) => c.AboutPage) },
  { path: 'track', loadComponent: () => import('./pages/track/track').then((c) => c.TrackPage) },
  { path: 'contact', loadComponent: () => import('./pages/contact/contact').then((c) => c.ContactPage) },
  { path: 'reservation', loadComponent: () => import('./pages/reservation/reservation').then((c) => c.ReservationPage) },
];
