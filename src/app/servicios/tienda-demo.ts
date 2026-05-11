import { Injectable, computed, signal } from '@angular/core';

interface ProductoDemo {
  producto: string;
  categoria: string;
  stock: string;
  precio: string;
  estado: string;
  codigo: string;
  proveedor: string;
  descripcion: string;
  tipoVenta?: 'unidad' | 'peso';
  unidadMedida?: 'und' | 'kg';
}

interface ProveedorDemo {
  proveedor: string;
  rubro: string;
  contacto: string;
  entrega: string;
  estado: string;
  telefono: string;
  notas: string;
}

interface UsuarioDemo {
  usuario: string;
  rol: string;
  acceso: string;
  turno: string;
  estado: string;
  clave: string;
  observaciones: string;
}

type CategoriaDemo = {
  nombre: string;
  items: string;
  color: string;
  descripcion: string;
  destacada: boolean;
};

type ItemCarrito = {
  nombre: string;
  cantidad: number;
  precio: number;
  categoria: string;
  codigo: string;
  tipoVenta: 'unidad' | 'peso';
  unidadMedida: 'und' | 'kg';
};

type NotificacionDemo = {
  id: number;
  texto: string;
};

@Injectable({ providedIn: 'root' })
export class TiendaDemoService {
  private readonly productosInternos = signal<ProductoDemo[]>([
    {
      producto: 'Leche Entera 1L',
      categoria: 'Lacteos',
      stock: '42 und',
      precio: 'S/ 5.90',
      estado: 'Disponible',
      codigo: 'QR-LEC-001',
      proveedor: 'Fresh Market SAC',
      descripcion: 'Leche entera de alta rotacion para venta rapida.',
      tipoVenta: 'unidad',
      unidadMedida: 'und'
    },
    {
      producto: 'Arroz Premium 5kg',
      categoria: 'Abarrotes',
      stock: '15 und',
      precio: 'S/ 24.50',
      estado: 'Stock medio',
      codigo: 'QR-ARR-002',
      proveedor: 'Distribuidora Norte',
      descripcion: 'Presentacion familiar con margen estable.',
      tipoVenta: 'unidad',
      unidadMedida: 'und'
    },
    {
      producto: 'Gaseosa Cola 3L',
      categoria: 'Bebidas',
      stock: '8 und',
      precio: 'S/ 11.90',
      estado: 'Stock bajo',
      codigo: 'QR-GAS-003',
      proveedor: 'Bebidas del Valle',
      descripcion: 'Producto ideal para promos de fin de semana.',
      tipoVenta: 'unidad',
      unidadMedida: 'und'
    },
    {
      producto: 'Detergente Floral',
      categoria: 'Limpieza',
      stock: '27 und',
      precio: 'S/ 14.80',
      estado: 'Disponible',
      codigo: 'QR-DET-004',
      proveedor: 'Hogar Limpio SAC',
      descripcion: 'Alta salida en compras del hogar.',
      tipoVenta: 'unidad',
      unidadMedida: 'und'
    },
    {
      producto: 'Arroz a granel',
      categoria: 'Abarrotes',
      stock: '120 kg',
      precio: 'S/ 4.80',
      estado: 'Disponible',
      codigo: 'QR-ARG-005',
      proveedor: 'Distribuidora Norte',
      descripcion: 'Venta por kilos para compras personalizadas.',
      tipoVenta: 'peso',
      unidadMedida: 'kg'
    },
    {
      producto: 'Azucar a granel',
      categoria: 'Abarrotes',
      stock: '90 kg',
      precio: 'S/ 4.20',
      estado: 'Disponible',
      codigo: 'QR-AZU-006',
      proveedor: 'Distribuidora Norte',
      descripcion: 'Azucar por peso para venta flexible.',
      tipoVenta: 'peso',
      unidadMedida: 'kg'
    },
    {
      producto: 'Carne de res',
      categoria: 'Carnes',
      stock: '48 kg',
      precio: 'S/ 23.90',
      estado: 'Disponible',
      codigo: 'QR-CAR-007',
      proveedor: 'Carnes Selectas',
      descripcion: 'Venta por kilo desde el mostrador.',
      tipoVenta: 'peso',
      unidadMedida: 'kg'
    }
  ]);

  private readonly proveedoresInternos = signal<ProveedorDemo[]>([
    {
      proveedor: 'Distribuidora Norte',
      rubro: 'Abarrotes',
      contacto: 'Carlos Mejia',
      entrega: '24 horas',
      estado: 'Activo',
      telefono: '987 552 311',
      notas: 'Entrega semanal con credito a 15 dias.'
    },
    {
      proveedor: 'Fresh Market SAC',
      rubro: 'Lacteos',
      contacto: 'Rosa Beltran',
      entrega: '48 horas',
      estado: 'Prioritario',
      telefono: '942 118 907',
      notas: 'Provee cadena fria y reposicion urgente.'
    },
    {
      proveedor: 'Bebidas del Valle',
      rubro: 'Bebidas',
      contacto: 'Pedro Salas',
      entrega: '24 horas',
      estado: 'Activo',
      telefono: '965 205 441',
      notas: 'Apoya con exhibidores y combos.'
    }
  ]);

  private readonly usuariosInternos = signal<UsuarioDemo[]>([
    {
      usuario: 'Ana Torres',
      rol: 'Administradora',
      acceso: 'Total',
      turno: 'Completo',
      estado: 'Conectada',
      clave: 'admin123',
      observaciones: 'Gestiona indicadores y comprobantes.'
    },
    {
      usuario: 'Luis Ramos',
      rol: 'Cajero',
      acceso: 'Ventas y caja',
      turno: 'Manana',
      estado: 'Activo',
      clave: 'caja123',
      observaciones: 'Encargado de ventas matutinas.'
    },
    {
      usuario: 'Maribel Soto',
      rol: 'Almacen',
      acceso: 'Stock y productos',
      turno: 'Tarde',
      estado: 'Activo',
      clave: 'almacen123',
      observaciones: 'Controla ingresos al inventario.'
    }
  ]);

  private readonly categoriasInternas = signal<CategoriaDemo[]>([
    { nombre: 'Abarrotes', items: '268 productos', color: 'azul', descripcion: 'Productos de alta reposicion.', destacada: true },
    { nombre: 'Bebidas', items: '143 productos', color: 'cielo', descripcion: 'Jugos, gaseosas y agua.', destacada: false },
    { nombre: 'Lacteos', items: '86 productos', color: 'amarillo', descripcion: 'Cadena fria y alta frecuencia.', destacada: false },
    { nombre: 'Limpieza', items: '118 productos', color: 'naranja', descripcion: 'Aseo del hogar.', destacada: false },
    { nombre: 'Snacks', items: '154 productos', color: 'azul', descripcion: 'Rotacion rapida en caja.', destacada: true },
    { nombre: 'Cuidado personal', items: '97 productos', color: 'cielo', descripcion: 'Higiene y bienestar.', destacada: false }
  ]);

  private readonly carritoInterno = signal<ItemCarrito[]>([
    { nombre: 'Arroz Premium 5kg', cantidad: 1, precio: 24.5, categoria: 'Abarrotes', codigo: 'QR-ARR-002', tipoVenta: 'unidad', unidadMedida: 'und' },
    { nombre: 'Leche Entera 1L', cantidad: 2, precio: 5.9, categoria: 'Lacteos', codigo: 'QR-LEC-001', tipoVenta: 'unidad', unidadMedida: 'und' },
    { nombre: 'Gaseosa Cola 3L', cantidad: 1, precio: 11.9, categoria: 'Bebidas', codigo: 'QR-GAS-003', tipoVenta: 'unidad', unidadMedida: 'und' }
  ]);

  private readonly actividadesInternas = signal<string[]>([
    'Venta registrada con boleta B001-2841 por S/ 53.20',
    'Nuevo proveedor agregado para bebidas y snacks',
    'Producto con QR actualizado para lectura rapida en caja',
    'Ajuste visual del panel de ingresos del mes'
  ]);

  private readonly notificacionesInternas = signal<NotificacionDemo[]>([]);
  private readonly secuenciaNotificacion = signal(1);

  readonly productos = computed(() => this.productosInternos());
  readonly proveedores = computed(() => this.proveedoresInternos());
  readonly usuarios = computed(() => this.usuariosInternos());
  readonly categorias = computed(() => this.categoriasInternas());
  readonly carrito = computed(() => this.carritoInterno());
  readonly actividades = computed(() => this.actividadesInternas());
  readonly notificaciones = computed(() => this.notificacionesInternas());

  readonly subtotal = computed(() =>
    this.carritoInterno().reduce((acumulado, item) => acumulado + item.precio * item.cantidad, 0)
  );

  readonly igv = computed(() => this.subtotal() * 0.18);
  readonly total = computed(() => this.subtotal() + this.igv());

  agregarProducto(producto: Omit<ProductoDemo, 'estado'>): void {
    const stockNumero = Number(producto.stock) || 0;
    const nuevo: ProductoDemo = {
      ...producto,
      stock: `${stockNumero} und`,
      estado: stockNumero <= 10 ? 'Stock bajo' : stockNumero <= 20 ? 'Stock medio' : 'Disponible'
    };

    this.productosInternos.update((actual) => [nuevo, ...actual]);
    this.registrarActividad(`Producto ${producto.producto} agregado al catalogo.`);
    this.mostrarNotificacion(`Producto registrado: ${producto.producto}`);
  }

  agregarProveedor(proveedor: ProveedorDemo): void {
    this.proveedoresInternos.update((actual) => [proveedor, ...actual]);
    this.registrarActividad(`Proveedor ${proveedor.proveedor} agregado al directorio.`);
    this.mostrarNotificacion(`Proveedor registrado: ${proveedor.proveedor}`);
  }

  agregarUsuario(usuario: UsuarioDemo): void {
    this.usuariosInternos.update((actual) => [usuario, ...actual]);
    this.registrarActividad(`Usuario ${usuario.usuario} creado con rol ${usuario.rol}.`);
    this.mostrarNotificacion(`Usuario agregado: ${usuario.usuario}`);
  }

  agregarCategoria(categoria: CategoriaDemo): void {
    this.categoriasInternas.update((actual) => [categoria, ...actual]);
    this.registrarActividad(`Categoria ${categoria.nombre} creada para el catalogo.`);
    this.mostrarNotificacion(`Categoria agregada: ${categoria.nombre}`);
  }

  alternarCategoriaDestacada(nombre: string): void {
    this.categoriasInternas.update((actual) =>
      actual.map((categoria) =>
        categoria.nombre === nombre ? { ...categoria, destacada: !categoria.destacada } : categoria
      )
    );

    const categoria = this.categoriasInternas().find((item) => item.nombre === nombre);
    this.mostrarNotificacion(
      categoria?.destacada ? `${nombre} ahora esta destacada` : `${nombre} ya no esta destacada`
    );
  }

  buscarProductosPorNombre(texto: string): ProductoDemo[] {
    const termino = texto.trim().toLowerCase();
    if (!termino) {
      return [];
    }

    return this.productosInternos().filter((producto) =>
      producto.producto.toLowerCase().includes(termino) ||
      producto.categoria.toLowerCase().includes(termino)
    );
  }

  agregarAlCarritoPorCodigo(codigo: string, cantidad = 1): boolean {
    const producto = this.productosInternos().find(
      (item) => item.codigo.toLowerCase() === codigo.trim().toLowerCase()
    );

    if (!producto) {
      this.mostrarNotificacion('Codigo no encontrado. Usa la busqueda por nombre.');
      return false;
    }

    this.agregarProductoAlCarrito(producto, cantidad);
    this.mostrarNotificacion(`Lectura correcta: ${producto.producto}`);
    return true;
  }

  agregarAlCarritoPorNombre(nombre: string, cantidad = 1): boolean {
    const producto = this.productosInternos().find(
      (item) => item.producto.toLowerCase() === nombre.trim().toLowerCase()
    );

    if (!producto) {
      this.mostrarNotificacion('No se encontro ese producto por nombre.');
      return false;
    }

    this.agregarProductoAlCarrito(producto, cantidad);
    this.mostrarNotificacion(`Producto agregado: ${producto.producto}`);
    return true;
  }

  actualizarCantidadCarrito(codigo: string, cantidad: number): void {
    const producto = this.carritoInterno().find((item) => item.codigo === codigo);
    if (!producto) {
      return;
    }

    const minimo = producto.tipoVenta === 'peso' ? 0.1 : 1;
    const normalizada = producto.tipoVenta === 'peso'
      ? Number(Math.max(cantidad, minimo).toFixed(2))
      : Math.max(Math.round(cantidad), minimo);

    this.carritoInterno.update((actual) =>
      actual.map((item) => (item.codigo === codigo ? { ...item, cantidad: normalizada } : item))
    );
  }

  quitarDelCarrito(codigo: string): void {
    const item = this.carritoInterno().find((producto) => producto.codigo === codigo);
    this.carritoInterno.update((actual) => actual.filter((producto) => producto.codigo !== codigo));
    if (item) {
      this.mostrarNotificacion(`${item.nombre} retirado de la venta.`);
    }
  }

  cambiarComprobante(tipo: string): void {
    this.mostrarNotificacion(`Comprobante seleccionado: ${tipo}`);
  }

  finalizarVenta(comprobante: string): void {
    if (this.carritoInterno().length === 0) {
      this.mostrarNotificacion('No hay productos en la venta actual.');
      return;
    }

    const total = this.total().toFixed(2);
    this.registrarActividad(`Venta finalizada con ${comprobante.toLowerCase()} por S/ ${total}`);
    this.carritoInterno.set([]);
    this.mostrarNotificacion(`Venta completada por S/ ${total}`);
  }

  abrirCaja(): void {
    this.mostrarNotificacion('Caja habilitada para un nuevo turno.');
  }

  ejecutarCorteCaja(): void {
    this.mostrarNotificacion(`Corte de caja simulado: S/ ${this.total().toFixed(2)} en proceso.`);
  }

  exportar(nombre: string): void {
    this.mostrarNotificacion(`Exportacion simulada: ${nombre}`);
  }

  verDetalle(titulo: string): void {
    this.mostrarNotificacion(`Vista abierta: ${titulo}`);
  }

  sincronizarInventario(): void {
    this.mostrarNotificacion('Inventario sincronizado con datos de demostracion.');
  }

  private agregarProductoAlCarrito(producto: ProductoDemo, cantidad: number): void {
    this.carritoInterno.update((actual) => {
      const indice = actual.findIndex((item) => item.nombre === producto.producto);
      const incremento =
        producto.tipoVenta === 'peso'
          ? Number(Math.max(cantidad, 0.1).toFixed(2))
          : Math.max(Math.round(cantidad), 1);

      if (indice >= 0) {
        return actual.map((item, posicion) =>
          posicion === indice
            ? {
                ...item,
                cantidad: producto.tipoVenta === 'peso'
                  ? Number((item.cantidad + incremento).toFixed(2))
                  : item.cantidad + incremento
              }
            : item
        );
      }

      return [
        ...actual,
        {
          nombre: producto.producto,
          cantidad: incremento,
          precio: this.parsearPrecio(producto.precio),
          categoria: producto.categoria,
          codigo: producto.codigo,
          tipoVenta: producto.tipoVenta ?? 'unidad',
          unidadMedida: producto.unidadMedida ?? 'und'
        }
      ];
    });
  }

  private parsearPrecio(texto: string): number {
    return Number(texto.replace('S/', '').trim()) || 0;
  }

  private registrarActividad(texto: string): void {
    this.actividadesInternas.update((actual) => [texto, ...actual].slice(0, 6));
  }

  private mostrarNotificacion(texto: string): void {
    const id = this.secuenciaNotificacion();
    this.secuenciaNotificacion.update((valor) => valor + 1);
    this.notificacionesInternas.update((actual) => [...actual, { id, texto }]);

    setTimeout(() => {
      this.notificacionesInternas.update((actual) => actual.filter((notificacion) => notificacion.id !== id));
    }, 2600);
  }
}
