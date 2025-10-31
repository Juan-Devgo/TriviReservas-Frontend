import { Component } from '@angular/core';
import { IconAccount } from "../../icons/icon-account/icon-account";
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-navigation-bar',
  imports: [IconAccount, RouterLink],
  templateUrl: './navigation-bar.html',
  styleUrl: './navigation-bar.css'
})
export class NavigationBar {

}
