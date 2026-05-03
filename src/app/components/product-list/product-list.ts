import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { ProductCard } from '../product-card/product-card';
import { ProductsService } from '../../services/productsService';
import { FormControl } from '@angular/forms';
import { debounceTime, distinctUntilChanged, startWith, map, switchMap } from 'rxjs';
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-product-list',
  imports: [ProductCard, ReactiveFormsModule, CommonModule],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList implements OnInit {
  //injeção dos produtos - trazendo da service | API
  injetaProdutos = inject(ProductsService);

  //fazendo a busca de produtos:

  busca = new FormControl('');

  produtosFiltrados$ = this.busca.valueChanges.pipe(
    startWith(''), //começa a busca vazio
    debounceTime(600),
    distinctUntilChanged(), //Ele evita emitir valores repetidos consecutivos.

    //  busca na API
    switchMap((termo) =>
      this.injetaProdutos.getProducts().pipe(
        map((produtos) => {
          const filtro = termo?.toLowerCase() || '';

          return produtos.filter((p) => p.title.toLowerCase().includes(filtro));
        }),
      ),
    ),
  );

  cdr = inject(ChangeDetectorRef); //atualiza sem renderizar a página
  produtos: any[] = [];
  carregando: boolean = true;

  ngOnInit(): void {
    console.log('Pedindo produtos para a API');
    //Chama um serviço no caso o productService que faz requisição para uma API.
    // .subscribe() é usado porque a resposta é um Observable (assíncrono).
    this.injetaProdutos.getProducts().subscribe({
      //é como se fosse o try/catch
      next: (dadosDaApi: any[]) => {
        console.log();

        // Pegamos a resposta da API e guardamos na nossa variável
        this.produtos = dadosDaApi;
        this.carregando = false; //desliga o carregamento quando chega
        this.cdr.detectChanges(); // força a visualização da tela a view (geralmente não precisa)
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

  // receberDetalhes(detalhes: any) {
  //   this.produtoSelecionadoId = detalhes.id;
  //   // console.log(this.produtoSelecionadoId);
  //   // console.log(this.produtos);
  // }
}
