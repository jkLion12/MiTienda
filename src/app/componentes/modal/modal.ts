import { Component, EventEmitter, Input, Output } from '@angular/core';
import { IconoComponent } from '../icono/icono';

@Component({
  selector: 'app-modal',
  imports: [IconoComponent],
  templateUrl: './modal.html',
  styleUrl: './modal.css'
})
export class ModalComponent {
  @Input({ required: true }) abierto = false;
  @Input({ required: true }) titulo = '';
  @Input() subtitulo = '';
  @Output() cerrar = new EventEmitter<void>();
}
