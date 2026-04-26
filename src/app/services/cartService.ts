import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Cart {

itens:any[] = [];

  adicionarAoCarrinho(produto: any) {
    this.itens.push(produto);
  }

  obterQuantidade(): number {
    return this.itens.length;
  }

  limparCarrinho() {
    this.itens = [];
    return this.itens;
  }
}




