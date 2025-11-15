import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MapService } from '../../services/map-service';
import { LodgingsService } from '../../services/lodgings-services';

@Component({
  selector: 'app-lodging-panel',
  standalone: true,
  templateUrl: './lodging-panel.html',
  styleUrls: ['./lodging-panel.css'],
  imports: [CommonModule, FormsModule],
})
export class LodgingPanel implements OnInit {
  constructor(private mapService: MapService, private lodgingsServices: LodgingsService) {}

  modoEdicion = false;

  huespedes = [1, 2, 3, 4, 5, 6];
  comentarios = [
    {
      nombre: 'Ana López',
      texto: 'Excelente lugar, muy tranquilo y limpio.',
      imagen: 'https://randomuser.me/api/portraits/women/12.jpg',
    },
    {
      nombre: 'Carlos Pérez',
      texto: 'El anfitrión fue muy amable y atento.',
      imagen: 'https://randomuser.me/api/portraits/men/22.jpg',
    },
  ];

  alojamiento = {
    nombre: 'Casa de descanso en el bosque',
    precio: 150000,
    checkIn: '2025-11-10',
    checkOut: '2025-11-15',
    huespedes: 2,
    generalidades:
      'Alojamiento completo con cocina equipada, Wi-Fi, parqueadero y zona de fogata. No se permiten mascotas.',
    imagenPrincipal: '',
    galeria: [
      'https://placehold.co/150x100?text=Img1',
      'https://placehold.co/150x100?text=Img2',
      'https://placehold.co/150x100?text=Img3',
    ],

    // 👇 Ubicación REAL
    location: {
      latitude: 4.5373,
      longitude: -75.6727,
    },
  };

  ngOnInit(): void {
    // 1. Crear el mapa dentro del div #map
    this.mapService.create('map', {
      lng: this.alojamiento.location.longitude,
      lat: this.alojamiento.location.latitude,
      zoom: 14,
    });

    // 2. Agregar el marcador fijo del alojamiento
    this.mapService.drawMarkers([
      {
        id: 3,
        location: {
          lng: this.alojamiento.location.longitude,
          lat: this.alojamiento.location.latitude,
        },
        title: this.alojamiento.nombre,
        photoUrl: this.alojamiento.imagenPrincipal || '',
      },
    ]);
  }

  toggleEdicion() {
    this.modoEdicion = !this.modoEdicion;
  }

  guardarCambios() {
    this.modoEdicion = false;
    alert('Cambios guardados correctamente.');
  }

  cambiarImagenPrincipal(event: any) {
    const file = event.target.files[0];
    if (file) this.alojamiento.imagenPrincipal = URL.createObjectURL(file);
  }

  agregarImagenGaleria(event: any) {
    const files = event.target.files;
    for (let file of files) {
      const url = URL.createObjectURL(file);
      this.alojamiento.galeria.push(url);
    }
  }

  eliminarImagenGaleria(imagen: string) {
    this.alojamiento.galeria = this.alojamiento.galeria.filter((img) => img !== imagen);
  }

  eliminarComentario(comentario: any) {
    this.comentarios = this.comentarios.filter((c) => c !== comentario);
  }
}
