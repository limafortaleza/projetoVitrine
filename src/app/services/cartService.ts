import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Cart {
  //BehaviorSubject serve para avisar a qualquer componente que o carrinho foi alterado.

  private itensSubject = new BehaviorSubject<any[]>([]);
  itens$ = this.itensSubject.asObservable();


  adicionarAoCarrinho(produto: any) {
    const itensAtuais = this.itensSubject.value;
    this.itensSubject.next([...itensAtuais, produto]);


  }

  somarValores() {
    let total = 0;
    this.itensSubject.value.forEach((item: any) => {
      total += item.price;
    });
    return total;
  }

  listarItensAdicionados() {
    return this.itensSubject.value;
  }


  obterQuantidade(): number {
    return this.itensSubject.value.length;
  }

  removerItem(index: number) {
    const itens = this.itensSubject.value;
    itens.splice(index, 1);
    this.itensSubject.next([...itens]);
  }

  limparCarrinho() {
    this.itensSubject.next([]);
  }
}
