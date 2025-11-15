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
      nombre: 'Cabaña en la montaña',
      anfitrion: 'Ana Pérez',
      descripcion: 'Hermosa cabaña con vistas a las montañas.',
      imagen: 'https://placehold.co/300x200?text=Cabaña+1'
    },
    {
      nombre: 'Apartamento en la ciudad',
      anfitrion: 'Carlos López',
      descripcion: 'Cómodo apartamento en el centro de la ciudad.',
      imagen: 'https://placehold.co/300x200?text=Apartamento+1'
    },
    {
      nombre: 'Villa frente al mar',
      anfitrion: 'María Gómez',
      descripcion: 'Relájate en esta villa con vista al mar.',
      imagen: 'https://placehold.co/300x200?text=Villa+1'
    }
  ];


  discoverLodgings = [
    {
      nombre: 'Hostal acogedor',
      anfitrion: 'Pedro Martínez',
      ubicacion: 'Barrio histórico',
      imagen: 'https://placehold.co/300x200?text=Hostal+1'
    },
    {
      nombre: 'Loft moderno',
      anfitrion: 'Lucía Fernández',
      ubicacion: 'Zona financiera',
      imagen: 'https://placehold.co/300x200?text=Loft+1'
    },
    {
      nombre: 'Casa de campo',
      anfitrion: 'Jorge Ramírez',
      ubicacion: 'Valle verde',
      imagen: 'https://placehold.co/300x200?text=Casa+1'
    }
  ];

}

