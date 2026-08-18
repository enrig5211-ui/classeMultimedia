import { Component, Input } from '@angular/core';
import { FiguraEstado } from '../../modelo/estados';

@Component({
  selector: 'app-figura-datos',
  templateUrl: './figura.html',
  styleUrl: './figura.scss'
})
export class FiguraDatosComponent {

  @Input() figura!: FiguraEstado;

}