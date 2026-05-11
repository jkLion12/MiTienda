import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IconoComponent } from '../../componentes/icono/icono';
import { ModalComponent } from '../../componentes/modal/modal';
import { TablaResumenComponent } from '../../componentes/tabla-resumen/tabla-resumen';
import { TiendaDemoService } from '../../servicios/tienda-demo';

@Component({
  selector: 'app-productos',
  imports: [TablaResumenComponent, ModalComponent, IconoComponent, FormsModule],
  templateUrl: './productos.html',
  styleUrl: './productos.css'
})
export class ProductosComponent {
  private readonly tienda = inject(TiendaDemoService);

  protected readonly filas = computed(() => this.tienda.productos());
  protected readonly columnas = ['Producto', 'Categoria', 'Stock', 'Precio', 'Estado'];
  protected readonly modalAbierto = signal(false);
  protected readonly formulario = {
    producto: '',
    categoria: 'Abarrotes',
    precio: '',
    stock: 0,
    codigo: '',
    proveedor: '',
    descripcion: ''
  };

  protected importarCatalogo(): void {
    const codigo = `QR-IMP-${this.tienda.productos().length + 1}`;
    this.tienda.agregarProducto({
      producto: 'Snack Mix Importado',
      categoria: 'Snacks',
      precio: 'S/ 7.80',
      stock: '18',
      codigo,
      proveedor: 'Demo Importaciones',
      descripcion: 'Producto de demostracion importado desde accion rapida.'
    });
  }

  protected guardarProducto(): void {
    this.tienda.agregarProducto({
      producto: this.formulario.producto,
      categoria: this.formulario.categoria,
      precio: this.formulario.precio.startsWith('S/') ? this.formulario.precio : `S/ ${this.formulario.precio}`,
      stock: String(this.formulario.stock),
      codigo: this.formulario.codigo,
      proveedor: this.formulario.proveedor,
      descripcion: this.formulario.descripcion
    });

    this.reiniciarFormulario();
    this.modalAbierto.set(false);
  }

  private reiniciarFormulario(): void {
    this.formulario.producto = '';
    this.formulario.categoria = 'Abarrotes';
    this.formulario.precio = '';
    this.formulario.stock = 0;
    this.formulario.codigo = '';
    this.formulario.proveedor = '';
    this.formulario.descripcion = '';
  }
}
