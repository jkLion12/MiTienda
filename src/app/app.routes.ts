import { Routes } from '@angular/router';
import { CategoriasComponent } from './paginas/categorias/categorias';
import { DashboardComponent } from './paginas/dashboard/dashboard';
import { IngresosComponent } from './paginas/ingresos/ingresos';
import { InicioSesionComponent } from './paginas/inicio-sesion/inicio-sesion';
import { PanelPrincipalComponent } from './paginas/panel-principal/panel-principal';
import { ProductosComponent } from './paginas/productos/productos';
import { ProveedoresComponent } from './paginas/proveedores/proveedores';
import { ReportesComponent } from './paginas/reportes/reportes';
import { UsuariosComponent } from './paginas/usuarios/usuarios';
import { VentasComponent } from './paginas/ventas/ventas';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'inicio-sesion',
    pathMatch: 'full'
  },
  {
    path: 'inicio-sesion',
    component: InicioSesionComponent
  },
  {
    path: 'panel',
    component: PanelPrincipalComponent,
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },
      {
        path: 'dashboard',
        component: DashboardComponent
      },
      {
        path: 'productos',
        component: ProductosComponent
      },
      {
        path: 'categorias',
        component: CategoriasComponent
      },
      {
        path: 'ventas',
        component: VentasComponent
      },
      {
        path: 'ingresos',
        component: IngresosComponent
      },
      {
        path: 'proveedores',
        component: ProveedoresComponent
      },
      {
        path: 'usuarios',
        component: UsuariosComponent
      },
      {
        path: 'reportes',
        component: ReportesComponent
      }
    ]
  },
  {
    path: '**',
    redirectTo: 'inicio-sesion'
  }
];
