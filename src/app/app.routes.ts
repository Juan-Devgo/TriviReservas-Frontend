import { Routes } from '@angular/router';
import { Home } from './home/home';
import { CreateLodging } from './create-lodging/create-lodging';
import { Login } from './login/login';
import { Register } from './register/register';
import { UserProfile } from './user-profile/user-profile';
import { HostProfile } from './host-profile/host-profile';
import { UserProfileEdit } from './user-profile-edit/user-profile-edit';
import { HostProfileEdit } from './host-profile-edit/host-profile-edit';
import { LodgingPanel } from './lodging-panel/lodging-panel';
import { HostPanel } from './host-panel/host-panel';
import { PageNotFound } from './page-not-found/page-not-found';
import { ResetPasswordRequest } from './reset-password-request/reset-password-request';

export const routes: Routes = [
  { path: 'register', component: Register },
  { path: 'login', component: Login },
  { path: 'reset-password-request', component: ResetPasswordRequest },
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'user-profile', component: UserProfile },
  { path: 'host-profile', component: HostProfile },
  { path: 'user-profile-edit', component: UserProfileEdit },
  { path: 'host-profile-edit', component: HostProfileEdit },
  { path: 'host-panel', component: HostPanel },
  { path: 'create-lodging', component: CreateLodging },
  { path: 'lodging-panel', component: LodgingPanel },
  { path: '**', component: PageNotFound },
];
