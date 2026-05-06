import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { routes } from './app.routes';
import { provideStore } from '@ngrx/store';
import { cartReducer } from './store/cart.reducer';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(),
    MatButtonModule,
    MatIconModule,
    provideStore({ carrinho: cartReducer }), //Registrando o carrinho
  ],
};
