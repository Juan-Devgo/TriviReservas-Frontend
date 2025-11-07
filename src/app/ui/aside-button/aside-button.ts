import { Component, Input } from '@angular/core';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-aside-button',
  imports: [RouterLink],
  templateUrl: './aside-button.html',
  styleUrl: './aside-button.css',
})
export class AsideButton {
  @Input() label: string = 'Default Label';
  @Input() route: string | undefined;
}
