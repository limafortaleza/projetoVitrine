import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-product-card',
  imports: [],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  @Input() produtoRecebido!: any;

  // quando envia o produto, tem que enviar o que estiver no método verDetalhes.
  @Output() abrirDetalhes = new EventEmitter();
  //Vai emitir algo para o PAI - product list, nesse caso vai ser o array inteiro da API

  someBotaoDetalhes = false;

  verDetalhes() {
    this.abrirDetalhes.emit(this.produtoRecebido);
    this.someBotaoDetalhes = true;
  }
}
