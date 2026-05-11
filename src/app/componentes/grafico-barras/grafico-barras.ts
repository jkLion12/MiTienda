import { Component, Input } from '@angular/core';
import { DatoGrafico } from '../../interfaces/grafico';
import { IconoComponent } from '../icono/icono';

@Component({
  selector: 'app-grafico-barras',
  imports: [IconoComponent],
  templateUrl: './grafico-barras.html',
  styleUrl: './grafico-barras.css'
})
export class GraficoBarrasComponent {
  @Input({ required: true }) titulo = '';
  @Input() subtitulo = '';
  @Input({ required: true }) datos: DatoGrafico[] = [];

  protected obtenerAltura(valor: number): number {
    const maximo = Math.max(...this.datos.map((dato) => dato.valor), 1);
    return (valor / maximo) * 100;
  }
}
