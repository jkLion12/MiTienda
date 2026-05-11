import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BarraLateralComponent } from '../../componentes/barra-lateral/barra-lateral';
import { BarraSuperiorComponent } from '../../componentes/barra-superior/barra-superior';
import { NotificacionesFlotantesComponent } from '../../componentes/notificaciones-flotantes/notificaciones-flotantes';
import { menuPrincipal } from '../../datos/datos-demo';

@Component({
  selector: 'app-panel-principal',
  imports: [RouterOutlet, BarraLateralComponent, BarraSuperiorComponent, NotificacionesFlotantesComponent],
  templateUrl: './panel-principal.html',
  styleUrl: './panel-principal.css'
})
export class PanelPrincipalComponent {
  protected readonly menuAbierto = signal(false);
  protected readonly menus = menuPrincipal;

  protected alternarMenu(): void {
    this.menuAbierto.update((valor) => !valor);
  }
}
