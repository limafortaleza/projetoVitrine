import { Component, inject } from '@angular/core';
import { MatToolbar } from "@angular/material/toolbar";
import { MatIcon } from "@angular/material/icon";
import { Cart } from '../../services/cartService';

@Component({
  selector: 'app-header',
  imports: [MatToolbar, MatIcon],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {

  injetarCarrinho = inject(Cart);
  

}
