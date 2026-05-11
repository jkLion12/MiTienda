import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IconoComponent } from '../../componentes/icono/icono';
import { ModalComponent } from '../../componentes/modal/modal';
import { TablaResumenComponent } from '../../componentes/tabla-resumen/tabla-resumen';
import { TiendaDemoService } from '../../servicios/tienda-demo';

@Component({
  selector: 'app-usuarios',
  imports: [TablaResumenComponent, ModalComponent, IconoComponent, FormsModule],
  templateUrl: './usuarios.html',
  styleUrl: './usuarios.css'
})
export class UsuariosComponent {
  private readonly tienda = inject(TiendaDemoService);

  protected readonly filas = computed(() => this.tienda.usuarios());
  protected readonly columnas = ['Usuario', 'Rol', 'Acceso', 'Turno', 'Estado'];
  protected readonly modalAbierto = signal(false);
  protected readonly formulario = {
    usuario: '',
    correo: '',
    rol: 'Administrador',
    turno: 'Manana',
    estado: 'Activo',
    clave: '',
    observaciones: ''
  };

  protected guardarUsuario(): void {
    const acceso =
      this.formulario.rol === 'Administrador'
        ? 'Total'
        : this.formulario.rol === 'Cajero'
          ? 'Ventas y caja'
          : 'Stock y productos';

    this.tienda.agregarUsuario({
      usuario: this.formulario.usuario,
      rol: this.formulario.rol,
      acceso,
      turno: this.formulario.turno,
      estado: this.formulario.estado,
      clave: this.formulario.clave,
      observaciones: `${this.formulario.correo} | ${this.formulario.observaciones}`.trim()
    });

    this.formulario.usuario = '';
    this.formulario.correo = '';
    this.formulario.rol = 'Administrador';
    this.formulario.turno = 'Manana';
    this.formulario.estado = 'Activo';
    this.formulario.clave = '';
    this.formulario.observaciones = '';
    this.modalAbierto.set(false);
  }
}
