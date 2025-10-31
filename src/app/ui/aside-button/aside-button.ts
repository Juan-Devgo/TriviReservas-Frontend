import { Component, Input } from '@angular/core';
import { IconHome } from '../../icons/icon-home/icon-home';

@Component({
  selector: 'app-aside-button',
  imports: [],
  templateUrl: './aside-button.html',
  styleUrl: './aside-button.css'
})
export class AsideButton {
  @Input() label: string = 'Default Label';
  @Input() route: string | undefined;
}
