import { Routes } from '@angular/router';
import { Home } from './home/home';
import { CreateLodging } from './create-lodging/create-lodging';
import { Login } from './login/login';
import { Register } from './register/register';
import { Profile } from './profile/profile';
import { LodgingPanel } from './lodging-panel/lodging-panel';
import { HostPanel } from './host-panel/host-panel';
import { PageNotFound } from './page-not-found/page-not-found';

export const routes: Routes = [
  { path: 'register', component: Register },
  { path: 'login', component: Login },
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'profile', component: Profile },
  { path: 'host-panel', component: HostPanel },
  { path: 'create-lodging', component: CreateLodging },
  { path: 'lodging-panel', component: LodgingPanel },
  { path: '**', component: PageNotFound },
];
