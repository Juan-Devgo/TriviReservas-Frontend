import { Component, ElementRef, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PlaceServicesService } from '../../services/place-services-service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-create-lodging',
  imports: [FormsModule],
  standalone: true,
  templateUrl: './create-lodging.html',
  styleUrl: './create-lodging.css'
})
export class CreateLodging {
  constructor(placeServicesService: PlaceServicesService) {

  }
  form = {
    nombre: '',
    precio: null as number | null,
    checkIn: '',
    checkOut: '',
    huespedes: 1,
    descripcion: ''
  };

  @ViewChild('previewPrincipal', { static: false }) previewPrincipal!: ElementRef;
  @ViewChild('previewGaleria', { static: false }) previewGaleria!: ElementRef;

  imagenPrincipalFile: File | null = null;
  galeriaFiles: File[] = [];

  cargarImagenPrincipal(event: Event) {
    const input = event.target as HTMLInputElement;
    if (!input.files || input.files.length === 0) return;

    this.imagenPrincipalFile = input.files[0];

    const reader = new FileReader();
    reader.onload = () => {
      const cont = document.getElementById('preview-principal')!;
      cont.innerHTML = ''; 

      const img = document.createElement('img');
      img.src = reader.result as string;
      img.className = 'w-full h-full object-cover rounded-xl';

      cont.appendChild(img);
    };
    reader.readAsDataURL(this.imagenPrincipalFile);
  }


  cargarGaleria(event: Event) {
    const input = event.target as HTMLInputElement;
    if (!input.files || input.files.length === 0) return;

    this.galeriaFiles = Array.from(input.files);

    const cont = document.getElementById('preview-galeria')!;
    cont.innerHTML = ''; 

    this.galeriaFiles.forEach(file => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = document.createElement('img');
        img.src = reader.result as string;
        img.className = 'w-full h-24 object-cover rounded-lg border';

        cont.appendChild(img);
      };
      reader.readAsDataURL(file);
    });
  }


  crearAlojamiento() {
    console.log('Datos enviados:', this.form);
    console.log('Imagen principal:', this.imagenPrincipalFile);
    console.log('Galería:', this.galeriaFiles);

    alert('Alojamiento creado con éxito 🎉');
  }
}