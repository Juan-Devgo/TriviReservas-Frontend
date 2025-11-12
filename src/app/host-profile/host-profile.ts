import { Component } from '@angular/core';
import { HomeAsideContent } from '../components/home-aside-content/home-aside-content';
import { ReservationsAsideProfile } from '../components/reservations-aside-profile/reservations-aside-profile';
import { NavigationBar } from '../components/navigation-bar/navigation-bar';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-host-profile',
  imports: [ReservationsAsideProfile, HomeAsideContent, NavigationBar, CommonModule],
  templateUrl: './host-profile.html',
  styleUrls: ['./host-profile.css']
})
export class HostProfile {
favoritos: any;

}
