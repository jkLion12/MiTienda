import { Component, Input } from '@angular/core';
import { DatoGrafico } from '../../interfaces/grafico';
import { IconoComponent } from '../icono/icono';

@Component({
  selector: 'app-grafico-linea',
  imports: [IconoComponent],
  templateUrl: './grafico-linea.html',
  styleUrl: './grafico-linea.css'
})
export class GraficoLineaComponent {
  @Input({ required: true }) titulo = '';
  @Input() subtitulo = '';
  @Input({ required: true }) datos: DatoGrafico[] = [];

  protected obtenerPuntos(): string {
    const maximo = Math.max(...this.datos.map((dato) => dato.valor), 1);

    return this.datos
      .map((dato, indice) => {
        const x = this.datos.length === 1 ? 180 : (indice / (this.datos.length - 1)) * 360;
        const y = 160 - (dato.valor / maximo) * 130;
        return `${x},${y}`;
      })
      .join(' ');
  }

  protected obtenerPuntoX(indice: number): number {
    return this.datos.length === 1 ? 180 : (indice / (this.datos.length - 1)) * 360;
  }

  protected obtenerPuntoY(valor: number): number {
    const maximo = Math.max(...this.datos.map((dato) => dato.valor), 1);
    return 160 - (valor / maximo) * 130;
  }
}
