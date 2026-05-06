import { ProductCard } from './../components/product-card/product-card';
import { createAction,props } from "@ngrx/store";

//Criando a interface de estado do meu carrinho
// Criando as propriedades que meu carrinho pode ter
//Define o Contrato do estado

export interface CartState {
    items:any[];
}

//Declarando o estado inicial para o carrinho = vazio
//O estado é imutável, quem muda o valor do estado é o reducer
//POrtanto ,aqui só inicializa , não atribui valor
export const initialCartState : CartState={
    items:[]
}

//Action: - Envia a intenção para o reducer.
export const AddToCart= createAction(
  //nome da action:
  '[Card de Produtos] Adcionar ao Carrinho',
  props<{product:any}>()

)




