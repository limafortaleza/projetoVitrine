import { Component, inject } from '@angular/core';
import { ProductCard } from '../product-card/product-card';
import { Details } from '../details/details';
import { ProductsService } from '../../services/productsService';
import { Cart } from '../../services/cartService';

@Component({
  selector: 'app-product-list',
  imports: [ProductCard, Details],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList {
  //injeção dos produtos - trazendo da service | API
  injetaProdutos = inject(ProductsService);
  // Métodos da Service ProductsService
  produtos = this.injetaProdutos.getProducts();

  produtoSelecionadoId: any;

  //recebe os dados que vem do filho (product-card) - no caso o array da service emitido pelo OUTPUT
  //o detalhe armazena o proprio array
  
  receberDetalhes(detalhes: any) {
    this.produtoSelecionadoId = detalhes.id;
    console.log(this.produtoSelecionadoId);
    // console.log(this.produtos);
  }
}
