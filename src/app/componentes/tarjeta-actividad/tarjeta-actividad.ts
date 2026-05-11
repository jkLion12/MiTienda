import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-tarjeta-actividad',
  templateUrl: './tarjeta-actividad.html',
  styleUrl: './tarjeta-actividad.css'
})
export class TarjetaActividadComponent {
  @Input({ required: true }) titulo = '';
  @Input({ required: true }) actividades: string[] = [];
}
