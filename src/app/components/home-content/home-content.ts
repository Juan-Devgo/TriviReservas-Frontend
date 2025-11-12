import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LodgingCard } from '../lodging-card/lodging-card';

@Component({
  selector: 'app-home-content',
  standalone: true,
  imports: [CommonModule, LodgingCard],
  templateUrl: './home-content.html',
  styleUrls: ['./home-content.css'],
})
export class HomeContent {
  popularLodgings = [
    {
      nombre: 'Cabaña del Lago',
      anfitrion: 'Ana Rodríguez',
      descripcion: 'Hermosa vista al lago y chimenea incluida.',
      imagen: 'assets/cabana-lago.jpg',
    },
    {
      nombre: 'Casa de Montaña',
      anfitrion: 'Pedro Torres',
      descripcion: 'Cerca del parque y rodeada de naturaleza.',
      imagen: 'assets/casa-montana.jpg',
    },
    {
      nombre: 'Loft Urbano',
      anfitrion: 'María Gómez',
      descripcion: 'Moderno loft en el corazón de la ciudad.',
      imagen: 'assets/loft-urbano.jpg',
    },
  ];

  discoverLodgings = [
    {
      nombre: 'Finca Verde',
      anfitrion: 'Carlos Ruiz',
      ubicacion: 'Antioquia, Colombia',
      imagen: 'assets/finca-verde.jpg',
    },
    {
      nombre: 'Apartamento Sol',
      anfitrion: 'Laura Restrepo',
      ubicacion: 'Medellín, Colombia',
      imagen: 'assets/apartamento-sol.jpg',
    },
    {
      nombre: 'Cabaña Azul',
      anfitrion: 'Jorge Pérez',
      ubicacion: 'Boyacá, Colombia',
      imagen: 'assets/cabana-azul.jpg',
    },
  ];
}
