import { Component } from '@angular/core';
import { HomeAsideContent } from '../components/home-aside-content/home-aside-content';
import { NavigationBar } from '../components/navigation-bar/navigation-bar';
import { HomeContent } from '../components/home-content/home-content';
import { DiscoverAsideHome } from "../components/discover-aside-home/discover-aside-home";

@Component({
  selector: 'app-home',
  imports: [HomeAsideContent, NavigationBar, HomeContent, DiscoverAsideHome],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home { }