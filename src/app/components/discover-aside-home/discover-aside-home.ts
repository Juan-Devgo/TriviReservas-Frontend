import { Component } from '@angular/core';
import { AsideButton } from "../../ui/aside-button/aside-button";
import { IconHome } from "../../icons/icon-home/icon-home";
import { IconReservations } from "../../icons/icon-reservations/icon-reservations";

@Component({
  selector: 'app-discover-aside-home',
  imports: [AsideButton, IconHome, IconReservations],
  templateUrl: './discover-aside-home.html',
  styleUrl: './discover-aside-home.css'
})
export class DiscoverAsideHome {

}
