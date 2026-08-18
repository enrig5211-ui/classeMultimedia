import {
  AfterViewInit,
  Component,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  OnDestroy,
  Output,
  ViewChild
} from '@angular/core';

import { FiguraEstado } from '../../modelo/estados';

@Component({
  selector: 'app-movimiento',
  templateUrl: './movimeinto.html',
  styleUrl: './movimeinto.scss'
})
export class MovimientoComponent implements AfterViewInit, OnDestroy {

  @Input() figura!: FiguraEstado;

  @Output()
  posicionCambiada = new EventEmitter<{
    x: number;
    y: number;
  }>();

  @ViewChild('area', { static: true })
  area!: ElementRef<HTMLDivElement>;


  // ===============================
  // MOVIMIENTO CON TECLADO
  // ===============================

  private teclasPresionadas = new Set<string>();

  private animacionId = 0;

  private velocidad = 5;


  ngAfterViewInit(): void {
    this.bucleMovimiento();
  }


  ngOnDestroy(): void {
    cancelAnimationFrame(this.animacionId);
  }


  @HostListener('window:keydown', ['$event'])
  teclaPresionada(event: KeyboardEvent): void {

    const tecla = event.key.toLowerCase();

    if (
      tecla === 'w' ||
      tecla === 'a' ||
      tecla === 's' ||
      tecla === 'd'
    ) {

      this.teclasPresionadas.add(tecla);

      event.preventDefault();
    }
  }


  @HostListener('window:keyup', ['$event'])
  teclaSoltada(event: KeyboardEvent): void {

    const tecla = event.key.toLowerCase();

    this.teclasPresionadas.delete(tecla);
  }


  private bucleMovimiento = (): void => {

    if (
      this.figura &&
      this.figura.visible &&
      this.teclasPresionadas.size > 0
    ) {

      let movimientoX = 0;
      let movimientoY = 0;


      // W = arriba
      if (this.teclasPresionadas.has('w')) {
        movimientoY -= this.velocidad;
      }


      // S = abajo
      if (this.teclasPresionadas.has('s')) {
        movimientoY += this.velocidad;
      }


      // A = izquierda
      if (this.teclasPresionadas.has('a')) {
        movimientoX -= this.velocidad;
      }


      // D = derecha
      if (this.teclasPresionadas.has('d')) {
        movimientoX += this.velocidad;
      }


      this.moverFigura(
        movimientoX,
        movimientoY
      );
    }


    this.animacionId =
      requestAnimationFrame(
        this.bucleMovimiento
      );
  };


  private moverFigura(
    movimientoX: number,
    movimientoY: number
  ): void {

    const rect =
      this.area.nativeElement.getBoundingClientRect();


    const limiteX =
      Math.max(
        0,
        rect.width - this.figura.size
      );


    const limiteY =
      Math.max(
        0,
        rect.height - this.figura.size
      );


    let nuevaX =
      this.figura.positionX +
      movimientoX;


    let nuevaY =
      this.figura.positionY +
      movimientoY;


    // Evitar que salga del área

    nuevaX = Math.max(
      0,
      Math.min(
        nuevaX,
        limiteX
      )
    );


    nuevaY = Math.max(
      0,
      Math.min(
        nuevaY,
        limiteY
      )
    );


    this.posicionCambiada.emit({
      x: Math.round(nuevaX),
      y: Math.round(nuevaY)
    });
  }



  // ===============================
  // MOVIMIENTO CON MOUSE
  // ===============================

  private arrastrando = false;

  private offsetX = 0;
  private offsetY = 0;


  iniciarMovimiento(
    event: PointerEvent
  ): void {

    if (!this.figura.visible) {
      return;
    }


    const rect =
      this.area.nativeElement.getBoundingClientRect();


    this.arrastrando = true;


    this.offsetX =
      event.clientX -
      rect.left -
      this.figura.positionX;


    this.offsetY =
      event.clientY -
      rect.top -
      this.figura.positionY;


    this.area.nativeElement.setPointerCapture(
      event.pointerId
    );


    event.preventDefault();
  }


  mover(
    event: PointerEvent
  ): void {

    if (!this.arrastrando) {
      return;
    }


    const rect =
      this.area.nativeElement.getBoundingClientRect();


    let x =
      event.clientX -
      rect.left -
      this.offsetX;


    let y =
      event.clientY -
      rect.top -
      this.offsetY;


    const limiteX =
      Math.max(
        0,
        rect.width - this.figura.size
      );


    const limiteY =
      Math.max(
        0,
        rect.height - this.figura.size
      );


    x = Math.max(
      0,
      Math.min(
        x,
        limiteX
      )
    );


    y = Math.max(
      0,
      Math.min(
        y,
        limiteY
      )
    );


    this.posicionCambiada.emit({
      x: Math.round(x),
      y: Math.round(y)
    });
  }


  terminarMovimiento(
    event: PointerEvent
  ): void {

    this.arrastrando = false;


    if (
      this.area.nativeElement.hasPointerCapture(
        event.pointerId
      )
    ) {

      this.area.nativeElement.releasePointerCapture(
        event.pointerId
      );
    }
  }
}