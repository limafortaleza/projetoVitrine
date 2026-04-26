import { Component, inject } from '@angular/core';
import { ProductCard } from '../product-card/product-card';
import { ProductsService } from '../../services/productsService';
import { Cart } from '../../services/cartService';

@Component({
  selector: 'app-product-list',
  imports: [ProductCard],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList {
  //injeção dos produtos - trazendo da service | API
  injetaProdutos = inject(ProductsService);
  // Métodos da Service ProductsService
  produtos = this.injetaProdutos.getProducts();
}
