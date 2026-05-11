import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IconoComponent } from '../../componentes/icono/icono';
import { ModalComponent } from '../../componentes/modal/modal';
import { TablaResumenComponent } from '../../componentes/tabla-resumen/tabla-resumen';
import { TiendaDemoService } from '../../servicios/tienda-demo';

@Component({
  selector: 'app-proveedores',
  imports: [TablaResumenComponent, ModalComponent, IconoComponent, FormsModule],
  templateUrl: './proveedores.html',
  styleUrl: './proveedores.css'
})
export class ProveedoresComponent {
  private readonly tienda = inject(TiendaDemoService);

  protected readonly filas = computed(() => this.tienda.proveedores());
  protected readonly columnas = ['Proveedor', 'Rubro', 'Contacto', 'Entrega', 'Estado'];
  protected readonly modalAbierto = signal(false);
  protected readonly formulario = {
    proveedor: '',
    rubro: '',
    contacto: '',
    telefono: '',
    entrega: '24 horas',
    estado: 'Activo',
    notas: ''
  };

  protected guardarProveedor(): void {
    this.tienda.agregarProveedor({ ...this.formulario });
    this.formulario.proveedor = '';
    this.formulario.rubro = '';
    this.formulario.contacto = '';
    this.formulario.telefono = '';
    this.formulario.entrega = '24 horas';
    this.formulario.estado = 'Activo';
    this.formulario.notas = '';
    this.modalAbierto.set(false);
  }
}
