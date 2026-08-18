import {
  Component,
  EventEmitter,
  Input,
  Output
} from '@angular/core';

@Component({
  selector: 'app-figura-control',
  templateUrl: './figura.html',
  styleUrl: './figura.scss'
})
export class FiguraControlComponent {

  @Input() size = 100;

  @Input() color = '#ff6b6b';

  @Input() visible = true;


  @Output()
  sizeCambiado =
    new EventEmitter<number>();


  @Output()
  colorCambiado =
    new EventEmitter<string>();


  @Output()
  visibilidadCambiada =
    new EventEmitter<boolean>();


  agrandar(): void {

    const nuevoTamano =
      Math.min(
        this.size + 20,
        220
      );

    this.sizeCambiado.emit(
      nuevoTamano
    );
  }


  achicar(): void {

    const nuevoTamano =
      Math.max(
        this.size - 20,
        40
      );

    this.sizeCambiado.emit(
      nuevoTamano
    );
  }


  cambiarColor(
    event: Event
  ): void {

    const input =
      event.target as HTMLInputElement;

    this.colorCambiado.emit(
      input.value
    );
  }


  cambiarVisibilidad(): void {

    this.visibilidadCambiada.emit(
      !this.visible
    );
  }

}