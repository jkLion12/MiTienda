import { Component, Input } from '@angular/core';
import { Indicador } from '../../interfaces/indicador';

@Component({
  selector: 'app-tarjeta-indicador',
  templateUrl: './tarjeta-indicador.html',
  styleUrl: './tarjeta-indicador.css'
})
export class TarjetaIndicadorComponent {
  @Input({ required: true }) indicador!: Indicador;
}
