import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IconoComponent } from '../../componentes/icono/icono';
import { TiendaDemoService } from '../../servicios/tienda-demo';

@Component({
  selector: 'app-ventas',
  imports: [FormsModule, IconoComponent],
  templateUrl: './ventas.html',
  styleUrl: './ventas.css'
})
export class VentasComponent {
  private readonly tienda = inject(TiendaDemoService);

  protected readonly carrito = computed(() => this.tienda.carrito());
  protected readonly subtotal = computed(() => this.tienda.subtotal().toFixed(2));
  protected readonly igv = computed(() => this.tienda.igv().toFixed(2));
  protected readonly total = computed(() => this.tienda.total().toFixed(2));
  protected readonly resultadosBusqueda = signal(this.tienda.buscarProductosPorNombre(''));
  protected readonly buscador = {
    codigo: '',
    nombre: '',
    cantidadUnidad: 1,
    cantidadPeso: 1
  };
  protected readonly comprobante = signal('Boleta');
  protected readonly mensajeBusqueda = signal('Escanea un codigo o escribe el nombre del producto.');

  protected abrirEscaner(): void {
    this.buscador.codigo = 'QR-LEC-001';
    this.buscador.cantidadUnidad = 1;
    this.simularEscaneo();
  }

  protected simularEscaneo(): void {
    const encontrado = this.tienda.agregarAlCarritoPorCodigo(this.buscador.codigo, this.buscador.cantidadUnidad);
    this.mensajeBusqueda.set(
      encontrado
        ? 'Producto detectado correctamente y agregado a la venta.'
        : 'No se encontro el codigo. Usa la busqueda por nombre para continuar.'
    );

    if (encontrado) {
      this.buscador.codigo = '';
      this.buscador.nombre = '';
      this.buscador.cantidadUnidad = 1;
      this.resultadosBusqueda.set([]);
    }
  }

  protected buscarPorNombre(): void {
    const resultados = this.tienda.buscarProductosPorNombre(this.buscador.nombre);
    this.resultadosBusqueda.set(resultados);
    this.mensajeBusqueda.set(
      resultados.length > 0
        ? 'Selecciona un producto de la lista sugerida.'
        : 'No hubo coincidencias. Intenta con otra palabra clave.'
    );
  }

  protected agregarDesdeBusqueda(nombre: string, tipoVenta: 'unidad' | 'peso'): void {
    const cantidad = tipoVenta === 'peso' ? this.buscador.cantidadPeso : this.buscador.cantidadUnidad;
    this.tienda.agregarAlCarritoPorNombre(nombre, cantidad);
    this.buscador.nombre = '';
    this.buscador.cantidadUnidad = 1;
    this.buscador.cantidadPeso = 1;
    this.resultadosBusqueda.set([]);
    this.mensajeBusqueda.set('Producto agregado por busqueda manual.');
  }

  protected actualizarCantidad(codigo: string, valor: string): void {
    const cantidad = Number(valor);
    if (!Number.isNaN(cantidad)) {
      this.tienda.actualizarCantidadCarrito(codigo, cantidad);
    }
  }

  protected quitarItem(codigo: string): void {
    this.tienda.quitarDelCarrito(codigo);
  }

  protected seleccionarComprobante(tipo: string): void {
    this.comprobante.set(tipo);
    this.tienda.cambiarComprobante(tipo);
  }

  protected finalizarVenta(): void {
    this.tienda.finalizarVenta(this.comprobante());
    this.resultadosBusqueda.set([]);
    this.mensajeBusqueda.set('Venta cerrada. Puedes comenzar una nueva operacion.');
  }
}
