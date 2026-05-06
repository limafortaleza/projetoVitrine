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
  productService = inject(ProductsService);

  busca = new FormControl('');

  //fazendo a busca de produtos por filtro de nome do produto:
  //!Pesquisei, não entendi bem.

  produtosFiltrados$ = this.busca.valueChanges.pipe(
    startWith(''), //começa a busca vazio
    debounceTime(600), //tempo de resposta
    distinctUntilChanged(), //Ele evita emitir valores repetidos consecutivos.

    switchMap((termo) =>
      this.productService.getProducts().pipe(
        map((produtos) => {
          const filtro = termo?.toLowerCase() || '';
          return produtos.filter((p) => p.title.toLowerCase().includes(filtro));
        }),
      ),
    ),
  );

  listaProdutos: any[] = [];

  carregando: boolean = true;

  ngOnInit(): void {
    console.log('Pedindo produtos para a API');
    //Chama um serviço no caso o productService que faz requisição para uma API.
    // .subscribe() é usado porque a resposta é um Observable (assíncrono).
    this.productService.getProducts().subscribe({
      //é como se fosse o try/catch
      next: (dadosDaApi: any[]) => {
        this.listaProdutos = dadosDaApi;
        console.log('Acessou a API');

        // Pegamos a resposta da API e guardamos no array vazio

        this.carregando = false; //desliga o carregamento quando os dados chegarem
      },
      error: (erro: any) => {
        console.log('Ops, deu ruim', erro);
        alert(
          'Não foi possível carregar os dados do servidor. Verifique sua conexão e tente novamente.',
        );
        this.carregando = false; // importante: não deixar o loading preso
      },
    });
  }
}
