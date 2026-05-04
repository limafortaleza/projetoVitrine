import { Component, inject } from '@angular/core';
import { Cart } from '../../services/cartService';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  injetarCarrinho = inject(Cart);
  injetaRouter = inject(Router);

  quantidade = this.injetarCarrinho.obterQuantidade();

  limparCarrinho() {
    this.injetarCarrinho.limparCarrinho();
  }
}
