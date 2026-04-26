import { Component, Input, Output, EventEmitter, inject } from '@angular/core';

@Component({
  selector: 'app-product-card',
  imports: [],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  @Input() produtoRecebido!: any;
  @Output() detalhes = new EventEmitter();

  verDetalhes() {
    this.detalhes.emit(this.produtoRecebido.id);
    console.log(this.produtoRecebido.id);
  }
}
