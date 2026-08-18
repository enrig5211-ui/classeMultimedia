import { Component } from '@angular/core';

import {
  FiguraDatosComponent
} from './componentes/figuraDatos/figure';

import {
  FiguraControlComponent
} from './componentes/figuraControl/figure';

import {
  MovimientoComponent
} from './componentes/movimiento/movimiento';

import {
  FiguraEstado
} from './modelo/estados';


@Component({
  selector: 'app-root',

  imports: [
    FiguraDatosComponent,
    MovimientoComponent,
    FiguraControlComponent
  ],

  templateUrl: './app.html',

  styleUrl: './app.scss'
})
export class App {

  figura: FiguraEstado = {

    positionX: 100,

    positionY: 100,

    size: 100,

    color: '#ff6b6b',

    visible: true

  };


  actualizarPosicion(
    posicion: {
      x: number;
      y: number;
    }
  ): void {

    this.figura = {

      ...this.figura,

      positionX:
        posicion.x,

      positionY:
        posicion.y

    };
  }


  actualizarTamano(
    size: number
  ): void {

    this.figura = {

      ...this.figura,

      size

    };
  }


  actualizarColor(
    color: string
  ): void {

    this.figura = {

      ...this.figura,

      color

    };
  }


  actualizarVisibilidad(
    visible: boolean
  ): void {

    this.figura = {

      ...this.figura,

      visible

    };
  }

}