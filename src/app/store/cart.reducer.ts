//receber a intenção da action
//Alterar o estado
//Devolver a atualização para a store

import { createReducer, on } from '@ngrx/store';
//faz a chamada da action, precisa passar o estado inicial do carrinho = "initialState"
import { AddToCart, initialCartState } from './cart.actions';

export const cartReducer = createReducer(
  initialCartState, //estado inicial do carrinho, que começa vazio

  //quando ouvir a ação AddCart, faça isso:
  on(AddToCart, (estadoAtual, action) => {
    console.log("reducer foi chamado",action.product.title);
    return{
      ...estadoAtual,// copia tudo do estado atual
      //atualizdo o valor dos itens
      items:[...estadoAtual.items,action.product]//adiciona os itens antigos e adiciona o novo no final.
    }

  }),
);
