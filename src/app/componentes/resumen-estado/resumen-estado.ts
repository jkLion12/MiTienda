import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-resumen-estado',
  templateUrl: './resumen-estado.html',
  styleUrl: './resumen-estado.css'
})
export class ResumenEstadoComponent {
  @Input({ required: true }) titulo = '';
  @Input({ required: true }) estados: { etiqueta: string; valor: string }[] = [];
}
