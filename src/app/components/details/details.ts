import { Component, Input } from '@angular/core';


@Component({
  selector: 'app-details',
  imports: [],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details {

  @Input () produtoRecebido!: any;

}
