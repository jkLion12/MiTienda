import { CommonModule } from '@angular/common';
import { Component, Input, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MenuNavegacion } from '../../interfaces/menu-navegacion';
import { IconoComponent } from '../icono/icono';
import { TiendaDemoService } from '../../servicios/tienda-demo';

@Component({
  selector: 'app-barra-lateral',
  imports: [CommonModule, RouterLink, RouterLinkActive, IconoComponent],
  templateUrl: './barra-lateral.html',
  styleUrl: './barra-lateral.css'
})
export class BarraLateralComponent {
  @Input({ required: true }) menus: MenuNavegacion[] = [];
  @Input() abierto = false;

  private readonly tienda = inject(TiendaDemoService);

  protected sincronizar(): void {
    this.tienda.sincronizarInventario();
  }
}
