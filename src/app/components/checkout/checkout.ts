import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Cart } from '../../services/cartService';

@Component({
  selector: 'app-checkout',
  imports: [ReactiveFormsModule],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css',
})
export class Checkout {
  cartService = inject(Cart);

  constructor(private router: Router) {}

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

  finalizarPedido() {
    if (this.checkoutForm.valid) {
      console.log('Pedido finalizado!', this.checkoutForm.value); //dados do cliente
      alert('Compra realizada com sucesso!');
      this.checkoutForm.reset(); // Limpa o formulário
      this.router.navigate(['/confirm']);
      
    } else {
      // Força a mostrar os erros se o usuário tentar burlar
      this.checkoutForm.markAllAsTouched();
    }
  }

  cancelarPedido() {
    this.cartService.limparCarrinho();
    this.router.navigate(['/']);
  }
}
