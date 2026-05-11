import { Component } from '@angular/core';
import { GraficoBarrasComponent } from '../../componentes/grafico-barras/grafico-barras';
import { GraficoLineaComponent } from '../../componentes/grafico-linea/grafico-linea';
import { ingresosMensuales, ventasSemanales } from '../../datos/datos-demo';

@Component({
  selector: 'app-ingresos',
  imports: [GraficoBarrasComponent, GraficoLineaComponent],
  templateUrl: './ingresos.html',
  styleUrl: './ingresos.css'
})
export class IngresosComponent {
  protected readonly mensual = ingresosMensuales;
  protected readonly diario = ventasSemanales;
}
