import { Component, EventEmitter, Output, inject } from '@angular/core';
import { Router } from '@angular/router';
import { IconoComponent } from '../icono/icono';
import { TiendaDemoService } from '../../servicios/tienda-demo';

@Component({
  selector: 'app-barra-superior',
  imports: [IconoComponent],
  templateUrl: './barra-superior.html',
  styleUrl: './barra-superior.css'
})
export class BarraSuperiorComponent {
  @Output() alternarMenu = new EventEmitter<void>();

  private readonly router = inject(Router);
  private readonly tienda = inject(TiendaDemoService);

  protected corteCaja(): void {
    this.tienda.ejecutarCorteCaja();
  }

  protected nuevaVenta(): void {
    this.router.navigateByUrl('/panel/ventas');
    this.tienda.abrirCaja();
  }
}
