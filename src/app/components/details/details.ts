import { Component, Input, Output,EventEmitter } from '@angular/core';


@Component({
  selector: 'app-details',
  imports: [],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details {

  @Input () produtoRecebido!: any;

  @Output() fecharDetalhes = new EventEmitter();


  adicionarAoCarrinho(){
    alert('Produto adicionado ao carrinho');
  }

}
