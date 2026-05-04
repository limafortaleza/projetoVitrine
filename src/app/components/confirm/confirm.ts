import { Component, inject } from '@angular/core';
import { Cart } from '../../services/cartService';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-confirm',
  imports: [RouterModule, CommonModule],
  templateUrl: './confirm.html',
  styleUrl: './confirm.css',
})
export class Confirm {

  
  cartService = inject(Cart);

  itens$ = this.cartService.itens$;
  total = this.cartService.somarValores();
}
