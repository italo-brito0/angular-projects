import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-sharing-data',
  imports: [],
  templateUrl: './sharing-data.html',
  styleUrl: './sharing-data.css',
})
export class SharingData {
  
  @Input() name = "";
  @Input() value = 10;
  @Input() pc = {cpu: "", gpu: ""};

}
