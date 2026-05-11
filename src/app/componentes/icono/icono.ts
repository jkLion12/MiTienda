import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-icono',
  templateUrl: './icono.html',
  styleUrl: './icono.css'
})
export class IconoComponent {
  @Input({ required: true }) nombre = '';
  @Input() tamano = 20;
}
