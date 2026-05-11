import { Component, Input, signal } from '@angular/core';

@Component({
  selector: 'app-tabla-resumen',
  templateUrl: './tabla-resumen.html',
  styleUrl: './tabla-resumen.css'
})
export class TablaResumenComponent {
  @Input({ required: true }) titulo = '';
  @Input({ required: true }) columnas: string[] = [];
  @Input({ required: true }) filas: any[] = [];
  protected readonly detalleVisible = signal(false);

  protected alternarDetalle(): void {
    this.detalleVisible.update((valor) => !valor);
  }
}
