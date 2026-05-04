import { Component, inject } from '@angular/core';
import { Cart } from '../../services/cartService';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Clientes } from '../../services/clientes';

@Component({
  selector: 'app-confirm',
  imports: [RouterModule, CommonModule],
  templateUrl: './confirm.html',
  styleUrl: './confirm.css',
})
export class Confirm {
  constructor(private router: Router) {}

  cartService = inject(Cart);

  //injetou a service de clientes cadastrados
  injetaCliente = inject(Clientes);

  //pegando os clientes que foram inseridos na service Clientes pelo component de checkout.
  dados: any = this.injetaCliente.getClientes();

  itens$ = this.cartService.itens$;
  total = this.cartService.somarValores();
  cancelaPedido() {
    this.cartService.limparCarrinho();
    this.router.navigate(['/']);
  }

  alterarDadosCliente() {
    this.router.navigate(['/checkout']);
  }

  fecharPedido() {
    alert('Obrigado pela compra! Volte sempre!');
    this.router.navigate(['/']);
    this.cartService.limparCarrinho();
  }
}
