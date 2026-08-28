import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-filho',
  imports: [],
  templateUrl: './filho.html',
  styleUrl: './filho.css',
})
export class Filho {

  @Output() changeNumber:EventEmitter<any> = new EventEmitter();

  mudarNumero() {
    this.changeNumber.emit()
  }
}
