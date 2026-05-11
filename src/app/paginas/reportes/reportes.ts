import { Component, inject, signal } from '@angular/core';
import { IconoComponent } from '../../componentes/icono/icono';
import { ModalComponent } from '../../componentes/modal/modal';
import { TiendaDemoService } from '../../servicios/tienda-demo';

@Component({
  selector: 'app-reportes',
  imports: [IconoComponent, ModalComponent],
  templateUrl: './reportes.html',
  styleUrl: './reportes.css'
})
export class ReportesComponent {
  private readonly tienda = inject(TiendaDemoService);

  protected readonly modalAbierto = signal(false);
  protected readonly reporteActivo = signal({
    titulo: '',
    descripcion: '',
    tono: 'azul'
  });

  protected readonly reportes = [
    { titulo: 'Boletas del dia', descripcion: 'Resumen de comprobantes emitidos por caja.', tono: 'azul' },
    { titulo: 'Facturas del mes', descripcion: 'Seguimiento tributario y ventas corporativas.', tono: 'cielo' },
    { titulo: 'Utilidad anual', descripcion: 'Analisis consolidado de ingresos y margen.', tono: 'amarillo' },
    { titulo: 'Rotacion de stock', descripcion: 'Productos mas vendidos y por reponer.', tono: 'naranja' }
  ];

  protected exportarPdf(): void {
    this.tienda.exportar('PDF del centro documental');
  }

  protected exportarExcel(): void {
    this.tienda.exportar('Excel del centro documental');
  }

  protected abrirVista(reporte: { titulo: string; descripcion: string; tono: string }): void {
    this.reporteActivo.set(reporte);
    this.modalAbierto.set(true);
    this.tienda.verDetalle(reporte.titulo);
  }
}
