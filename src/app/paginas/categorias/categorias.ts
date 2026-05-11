import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IconoComponent } from '../../componentes/icono/icono';
import { ModalComponent } from '../../componentes/modal/modal';
import { TiendaDemoService } from '../../servicios/tienda-demo';

@Component({
  selector: 'app-categorias',
  imports: [ModalComponent, IconoComponent, FormsModule],
  templateUrl: './categorias.html',
  styleUrl: './categorias.css'
})
export class CategoriasComponent {
  private readonly tienda = inject(TiendaDemoService);

  protected readonly categorias = computed(() => this.tienda.categorias());
  protected readonly modalAbierto = signal(false);
  protected readonly formulario = {
    nombre: '',
    items: 0,
    color: 'azul',
    descripcion: ''
  };

  protected guardarCategoria(): void {
    this.tienda.agregarCategoria({
      nombre: this.formulario.nombre,
      items: `${this.formulario.items} productos`,
      color: this.formulario.color,
      descripcion: this.formulario.descripcion,
      destacada: false
    });

    this.formulario.nombre = '';
    this.formulario.items = 0;
    this.formulario.color = 'azul';
    this.formulario.descripcion = '';
    this.modalAbierto.set(false);
  }

  protected alternarDestacado(nombre: string): void {
    this.tienda.alternarCategoriaDestacada(nombre);
  }
}
