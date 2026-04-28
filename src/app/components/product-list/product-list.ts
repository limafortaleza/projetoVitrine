import { Component, inject, OnInit,ChangeDetectorRef } from '@angular/core';
import { ProductCard } from '../product-card/product-card';
import { Details } from '../details/details';
import { ProductsService } from '../../services/productsService';

@Component({
  selector: 'app-product-list',
  imports: [ProductCard, Details],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList implements OnInit {
  //injeção dos produtos - trazendo da service | API
  injetaProdutos = inject(ProductsService);

  cdr = inject(ChangeDetectorRef); //atualiza sem renderizar a página


  produtos: any[] = [];

  carregando:boolean = true;

  produtoSelecionadoId: any;

  ngOnInit(): void {
    console.log('Pedindo produtos para a API');
    this.injetaProdutos.getProducts().subscribe({
      //é como se fosse o try/catch
      next: (dadosDaApi: any[]) => {
        console.log('Os dados chegaram!');

        // Pegamos a resposta da API e guardamos na nossa variável
        this.produtos = dadosDaApi;
        this.carregando = false; //desliga o carregamento quando chega
        this.cdr.detectChanges(); // atualiza a view (geralmente não precisa)

      },
      error: (erro: any) => {
        console.log('Ops, deu ruim', erro);
        this.carregando = false; // importante: não deixar o loading preso
        alert('Ops, deu ruim');
      },
    });
  }

  //recebe os dados que vem do filho (product-card) - no caso o array da service emitido pelo OUTPUT
  //o detalhe armazena o proprio array

  receberDetalhes(detalhes: any) {
    this.produtoSelecionadoId = detalhes.id;
    // console.log(this.produtoSelecionadoId);
    // console.log(this.produtos);
  }

  
}
