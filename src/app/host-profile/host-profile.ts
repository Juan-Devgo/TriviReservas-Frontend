import { Component } from '@angular/core';
import { HomeAsideContent } from '../components/home-aside-content/home-aside-content';
import { NavigationBar } from '../components/navigation-bar/navigation-bar';
import { HomeContent } from '../components/home-content/home-content';

@Component({
  selector: 'app-host-profile',
  imports: [HomeAsideContent, NavigationBar, HomeContent],
  templateUrl: './host-profile.html',
  styleUrl: './host-profile.css'
})
export class HostProfile {

}
