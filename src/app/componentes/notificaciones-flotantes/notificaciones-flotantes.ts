import { Component, inject } from '@angular/core';
import { TiendaDemoService } from '../../servicios/tienda-demo';
import { IconoComponent } from '../icono/icono';

@Component({
  selector: 'app-notificaciones-flotantes',
  imports: [IconoComponent],
  templateUrl: './notificaciones-flotantes.html',
  styleUrl: './notificaciones-flotantes.css'
})
export class NotificacionesFlotantesComponent {
  protected readonly tienda = inject(TiendaDemoService);
}
