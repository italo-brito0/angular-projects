import { Component } from '@angular/core';
import { Filho } from '../filho/filho';

@Component({
  selector: 'app-pai',
  imports: [Filho],
  templateUrl: './pai.html',
  styleUrl: './pai.css',
})
export class Pai {
  numero: number = 0

  mudarNumero() {
    this.numero = Math.random() * 10
  }
  
}
