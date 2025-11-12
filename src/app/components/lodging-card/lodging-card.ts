import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-lodging-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lodging-card.html',
  styleUrls: ['./lodging-card.css'],
})
export class LodgingCard {
  @Input() nombre!: string;
  @Input() anfitrion!: string;
  @Input() descripcion?: string;
  @Input() ubicacion?: string;
  @Input() imagen!: string;
}
