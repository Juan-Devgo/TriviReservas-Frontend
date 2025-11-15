import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';


interface DetalleMovimiento {
  fecha: string;
  evento: string;
  valor: string | number;
  negativo?: boolean;
}

interface Alojamiento {
  id: number;
  nombre: string;
  ingresos: number;
  visitas: number;
  calificacion: number;
  detalles: DetalleMovimiento[];
}

@Component({
  selector: 'app-host-panel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './host-panel.html',
  styleUrl: './host-panel.css'
})
export class HostPanel {
alojamientos: Alojamiento[] = [ //ng generate service user-service --skip-tests
    {
      id: 1,
      nombre: "Alojamiento 1",
      ingresos: 2400000,
      visitas: 58,
      calificacion: 4.8,
      detalles: [
        { fecha: "2025-01-03", evento: "Pago recibido", valor: 320000 },
        { fecha: "2025-01-02", evento: "Limpieza", valor: -40000, negativo: true },
        { fecha: "2024-12-30", evento: "Nueva reserva", valor: 450000 }
      ]
    },
    {
      id: 2,
      nombre: "Alojamiento 2",
      ingresos: 1800000,
      visitas: 34,
      calificacion: 4.6,
      detalles: [
        { fecha: "2025-01-05", evento: "Pago recibido", valor: 280000 },
        { fecha: "2025-01-02", evento: "Reparación menor", valor: -30000, negativo: true },
        { fecha: "2024-12-28", evento: "Nueva reserva", valor: 400000 }
      ]
    }
  ];

  alojamientoActivo!: Alojamiento;

  ngOnInit() {
    this.generarBotones();
  }

  generarBotones() {
    const contenedor = document.getElementById('lista-alojamientos')!;

    contenedor.innerHTML = ""; // limpia

    this.alojamientos.forEach((alojamiento) => {
      const btn = document.createElement('button');
      btn.classList.add('alojamiento-btn');
      btn.textContent = alojamiento.nombre;

      btn.onclick = () => {
        this.seleccionarAlojamiento(alojamiento);
        this.actualizarEstadoBotones();
      };

      contenedor.appendChild(btn);
    });
  }

  actualizarEstadoBotones() {
    const botones = document.querySelectorAll('.alojamiento-btn');
    botones.forEach(b => b.classList.remove('active'));

    const activo = Array.from(botones).find(
      b => b.textContent === this.alojamientoActivo.nombre
    );

    activo?.classList.add('active');
  }

  seleccionarAlojamiento(alojamiento: Alojamiento) {
    this.alojamientoActivo = alojamiento;

    const panel = document.getElementById('panel-info')!;
    panel.innerHTML = `
      <h2>${alojamiento.nombre}</h2>

      <div class="grid">
        <p><strong>Ingresos:</strong> $${alojamiento.ingresos}</p>
        <p><strong>Visitas:</strong> ${alojamiento.visitas}</p>
        <p><strong>Calificación:</strong> ${alojamiento.calificacion}</p>
      </div>

      <h3 style="margin-top:20px; font-weight:600">Movimientos recientes</h3>

      <table class="table">
        <thead>
          <tr>
            <th>Fecha</th>
            <th>Evento</th>
            <th>Valor</th>
          </tr>
        </thead>
        <tbody>
          ${alojamiento.detalles.map(d => `
            <tr>
              <td>${d.fecha}</td>
              <td>${d.evento}</td>
              <td style="color:${d.negativo ? 'red' : 'green'}">
                ${d.negativo ? '-' : '+'} $${d.valor}
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  }
}
