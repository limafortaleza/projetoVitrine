import { TruncatePipe } from './../../pipe/truncate-pipe';
import { Component, Input } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-card',
  imports: [RouterModule, CommonModule, TruncatePipe],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  @Input() produtoRecebido!: any;

  // quando envia o produto, tem que enviar o que estiver no método verDetalhes.
  // @Output() abrirDetalhes = new EventEmitter(); // o Router evita a necessidade do Output
  //Vai emitir algo para o PAI - product list, nesse caso vai ser o array inteiro da API

  // verDetalhes() {
  //   this.abrirDetalhes.emit(this.produtoRecebido);
  // }
}
