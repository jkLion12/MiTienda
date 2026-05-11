import { Component, computed, inject } from '@angular/core';
import { GraficoBarrasComponent } from '../../componentes/grafico-barras/grafico-barras';
import { GraficoLineaComponent } from '../../componentes/grafico-linea/grafico-linea';
import { IconoComponent } from '../../componentes/icono/icono';
import { ResumenEstadoComponent } from '../../componentes/resumen-estado/resumen-estado';
import { TablaResumenComponent } from '../../componentes/tabla-resumen/tabla-resumen';
import { TarjetaActividadComponent } from '../../componentes/tarjeta-actividad/tarjeta-actividad';
import { TarjetaIndicadorComponent } from '../../componentes/tarjeta-indicador/tarjeta-indicador';
import {
  estadosOperativos,
  indicadoresDashboard,
  ingresosMensuales,
  ventasSemanales
} from '../../datos/datos-demo';
import { TiendaDemoService } from '../../servicios/tienda-demo';

@Component({
  selector: 'app-dashboard',
  imports: [
    GraficoBarrasComponent,
    GraficoLineaComponent,
    IconoComponent,
    ResumenEstadoComponent,
    TablaResumenComponent,
    TarjetaActividadComponent,
    TarjetaIndicadorComponent
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent {
  private readonly tienda = inject(TiendaDemoService);

  protected readonly indicadores = indicadoresDashboard;
  protected readonly ventasSemanales = ventasSemanales;
  protected readonly ingresosMensuales = ingresosMensuales;
  protected readonly actividades = computed(() => this.tienda.actividades());
  protected readonly estados = estadosOperativos;
  protected readonly productos = computed(() => this.tienda.productos());
  protected readonly columnasProductos = ['Producto', 'Categoria', 'Stock', 'Precio', 'Estado'];

  protected abrirCaja(): void {
    this.tienda.abrirCaja();
  }

  protected exportar(): void {
    this.tienda.exportar('Reporte ejecutivo del dashboard');
  }
}
