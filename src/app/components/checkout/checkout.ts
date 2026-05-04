import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Clientes } from '../../services/clientes';

@Component({
  selector: 'app-checkout',
  imports: [ReactiveFormsModule],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css',
})
export class Checkout {
  constructor(private router: Router) {}

  //Criei uma service para armazenar os dados dos clientes e compartilhar com o component de confirmação do pedido (componente "Confirm")
  injetaCliente$ = inject(Clientes);
  dados!: any;

  checkoutForm = new FormGroup({
    nome: new FormControl('', [Validators.required, Validators.minLength(3)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    endereco: new FormControl('', [Validators.required]),
    numeroCartao: new FormControl('', [
      Validators.required,
      Validators.minLength(16),
      Validators.maxLength(16),
    ]),
    codigoSeguranca: new FormControl('', [
      Validators.required,
      Validators.minLength(3),
      Validators.maxLength(3),
    ]),
  });

  confirmarDados() {
    // Verifica se o formulário é válido
    if (this.checkoutForm.valid) {
      this.dados = this.checkoutForm.value;
      console.log('Pedido finalizado!', this.checkoutForm.value); //dados do cliente
      this.checkoutForm.reset(); // Limpa o formulário
      this.router.navigate(['/confirm']);
      this.injetaCliente$.setClientes(this.dados);
      console.log(this.dados);

    } else {
      // Força a mostrar os erros se o usuário tentar burlar
      this.checkoutForm.markAllAsTouched();
    }
  }

  cancelarPedido() {
    // this.cartService.limparCarrinho();
    this.router.navigate(['/']);
  }
}
