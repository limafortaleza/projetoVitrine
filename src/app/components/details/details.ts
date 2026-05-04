import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductsService } from '../../services/productsService';
import { Cart } from '../../services/cartService';
import { CurrencyPipe } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-details',
  imports: [CurrencyPipe, RouterModule],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details implements OnInit {
  route = inject(ActivatedRoute);
  injetaProdutos = inject(ProductsService);
  injetaCarrinho = inject(Cart);

  adicionarAoCarrinho(produto: any) {
    this.injetaCarrinho.adicionarAoCarrinho(produto);
    console.log(produto);
    // alert('Produto adicionado ao carrinho!');
  }

  removerDoCarrinho(index: number) {
    this.injetaCarrinho.removerItem(index);
  }

  produtoRecebido = signal<any>(null);

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    console.log('ID capturado da rota:', id);

    this.injetaProdutos.getProductById(id).subscribe({
      // Se a requisição der certo, entra no 'next'
      next: (produto) => {
        this.produtoRecebido.set(produto);
        console.log('Produto carregado com sucesso:', this.produtoRecebido);
      },
      // Se a requisição der erro, entra no 'error'
      error: (erro) => {
        console.error('Ops! Erro ao buscar o produto:', erro);
        alert('Não foi possível carregar os detalhes. Verifique o console.');
      },
    });
  }
}
