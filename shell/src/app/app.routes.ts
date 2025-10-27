import { Routes } from '@angular/router';
import { loadRemoteModule } from '@angular-architects/native-federation';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home-page.component').then(m => m.HomePageComponent)
  },
  {
    path: 'login',
    loadComponent: () => loadRemoteModule('mfe1', './Login').then(m => m.LoginComponent)
  },
  {
    path: 'contacto',
    loadComponent: () => loadRemoteModule('mfe2', './Contact').then(m => m.ContactComponent)
  }
];
