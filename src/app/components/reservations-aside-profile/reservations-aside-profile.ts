import { Component } from '@angular/core';
import { IconCancelledReservations } from "../../icons/icon-cancelled-reservations/icon-cancelled-reservations";
import { IconFinishedReservations } from "../../icons/icon-finished-reservations/icon-finished-reservations";
import { IconCurrentReservations } from "../../icons/icon-current-reservations/icon-current-reservations";
import { AsideButton } from '../../ui/aside-button/aside-button';

@Component({
  selector: 'app-reservations-aside-profile',
  imports: [AsideButton ,IconCancelledReservations, IconFinishedReservations, IconCurrentReservations],
  templateUrl: './reservations-aside-profile.html',
  styleUrl: './reservations-aside-profile.css'

})
export class ReservationsAsideProfile {

}
