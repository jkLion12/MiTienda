import { DatoGrafico } from '../interfaces/grafico';
import { Indicador } from '../interfaces/indicador';
import { MenuNavegacion } from '../interfaces/menu-navegacion';
import { FilaTabla } from '../interfaces/tabla';

export const menuPrincipal: MenuNavegacion[] = [
  { etiqueta: 'Dashboard', ruta: '/panel/dashboard', icono: 'dashboard', descripcion: 'Vista general del negocio' },
  { etiqueta: 'Productos', ruta: '/panel/productos', icono: 'productos', descripcion: 'Catalogo y stock' },
  { etiqueta: 'Categorias', ruta: '/panel/categorias', icono: 'categorias', descripcion: 'Clasificacion comercial' },
  { etiqueta: 'Ventas', ruta: '/panel/ventas', icono: 'ventas', descripcion: 'Caja y ventas rapidas' },
  { etiqueta: 'Ingresos', ruta: '/panel/ingresos', icono: 'ingresos', descripcion: 'Ganancias por periodo' },
  { etiqueta: 'Proveedores', ruta: '/panel/proveedores', icono: 'proveedores', descripcion: 'Abastecimiento y compras' },
  { etiqueta: 'Usuarios', ruta: '/panel/usuarios', icono: 'usuarios', descripcion: 'Accesos y roles' },
  { etiqueta: 'Reportes', ruta: '/panel/reportes', icono: 'reportes', descripcion: 'Boletas, facturas y analitica' }
];

export const indicadoresDashboard: Indicador[] = [
  { titulo: 'Ventas del dia', valor: 'S/ 4,860', detalle: '128 comprobantes emitidos', variacion: '+12.8%', color: 'azul', icono: '↗' },
  { titulo: 'Stock critico', valor: '18', detalle: 'Productos por reponer hoy', variacion: '-3 alertas', color: 'naranja', icono: '!' },
  { titulo: 'Ticket promedio', valor: 'S/ 37.90', detalle: 'Mayor que ayer', variacion: '+6.1%', color: 'amarillo', icono: '◎' },
  { titulo: 'Clientes recurrentes', valor: '64%', detalle: 'Retorno semanal estimado', variacion: '+4.5%', color: 'cielo', icono: '♥' }
];

export const ventasSemanales: DatoGrafico[] = [
  { etiqueta: 'Lun', valor: 45 },
  { etiqueta: 'Mar', valor: 58 },
  { etiqueta: 'Mie', valor: 72 },
  { etiqueta: 'Jue', valor: 64 },
  { etiqueta: 'Vie', valor: 88 },
  { etiqueta: 'Sab', valor: 95 },
  { etiqueta: 'Dom', valor: 76 }
];

export const ingresosMensuales: DatoGrafico[] = [
  { etiqueta: 'Ene', valor: 62 },
  { etiqueta: 'Feb', valor: 69 },
  { etiqueta: 'Mar', valor: 74 },
  { etiqueta: 'Abr', valor: 78 },
  { etiqueta: 'May', valor: 91 },
  { etiqueta: 'Jun', valor: 86 }
];

export const tablaProductos: FilaTabla[] = [
  { producto: 'Leche Entera 1L', categoria: 'Lacteos', stock: '42 und', precio: 'S/ 5.90', estado: 'Disponible' },
  { producto: 'Arroz Premium 5kg', categoria: 'Abarrotes', stock: '15 und', precio: 'S/ 24.50', estado: 'Stock medio' },
  { producto: 'Gaseosa Cola 3L', categoria: 'Bebidas', stock: '8 und', precio: 'S/ 11.90', estado: 'Stock bajo' },
  { producto: 'Detergente Floral', categoria: 'Limpieza', stock: '27 und', precio: 'S/ 14.80', estado: 'Disponible' }
];

export const tablaProveedores: FilaTabla[] = [
  { proveedor: 'Distribuidora Norte', rubro: 'Abarrotes', contacto: '987 552 311', entrega: '24 horas', estado: 'Activo' },
  { proveedor: 'Fresh Market SAC', rubro: 'Lacteos', contacto: '942 118 907', entrega: '48 horas', estado: 'Prioritario' },
  { proveedor: 'Bebidas del Valle', rubro: 'Bebidas', contacto: '965 205 441', entrega: '24 horas', estado: 'Activo' }
];

export const tablaUsuarios: FilaTabla[] = [
  { usuario: 'Ana Torres', rol: 'Administradora', acceso: 'Total', turno: 'Completo', estado: 'Conectada' },
  { usuario: 'Luis Ramos', rol: 'Cajero', acceso: 'Ventas y caja', turno: 'Manana', estado: 'Activo' },
  { usuario: 'Maribel Soto', rol: 'Almacen', acceso: 'Stock y productos', turno: 'Tarde', estado: 'Activo' }
];

export const actividadesRecientes = [
  'Venta registrada con boleta B001-2841 por S/ 53.20',
  'Nuevo proveedor agregado para bebidas y snacks',
  'Producto con QR actualizado para lectura rapida en caja',
  'Ajuste visual del panel de ingresos del mes'
];

export const estadosOperativos = [
  { etiqueta: 'Cajas activas', valor: '03' },
  { etiqueta: 'Ordenes pendientes', valor: '11' },
  { etiqueta: 'Reabastecimientos', valor: '07' },
  { etiqueta: 'Facturas emitidas', valor: '29' }
];
