import { Component, inject } from '@angular/core';
import { MatToolbar } from "@angular/material/toolbar";
import { MatIcon } from "@angular/material/icon";
import { Cart } from '../../services/cartService';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [MatToolbar, MatIcon,RouterModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {

  injetarCarrinho = inject(Cart);


}
