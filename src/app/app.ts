import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Home } from "./components/home/home";
import { Data } from "./components/data/data";
import { SharingData } from "./components/sharing-data/sharing-data";
import { Conditional } from "./components/conditional/conditional";
import { Pai } from './components/pai/pai';
import { Filho } from './components/filho/filho';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Home, Data, SharingData, Conditional, Pai, Filho],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('treino');

  lete = 10

  nome = "italo"
  value  = this.lete

}
