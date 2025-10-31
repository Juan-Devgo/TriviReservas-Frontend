import { Component } from '@angular/core';
import { RouterLink } from "@angular/router";
import { DiscoverAsideHome } from "../components/discover-aside-home/discover-aside-home";
import { HomeAsideContent } from "../components/home-aside-content/home-aside-content";
import { NavigationBar } from "../components/navigation-bar/navigation-bar";
import { HomeContent } from "../components/home-content/home-content";

@Component({
  selector: 'app-home',
  imports: [RouterLink, DiscoverAsideHome, HomeAsideContent, NavigationBar, HomeContent],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

}
