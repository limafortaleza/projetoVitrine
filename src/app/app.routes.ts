import { Routes} from '@angular/router';
import { ProductList } from './components/product-list/product-list';
import { Details } from './components/details/details';
import { Checkout } from './components/checkout/checkout';
import { Confirm } from './components/confirm/confirm';




export const routes: Routes = [
  { path: '', component: ProductList },
  { path: 'produto/:id', component: Details }, //nova rota
  { path: 'checkout', component: Checkout },
  {path: 'confirm', component: Confirm}
  // { path: 'confirm', component: Confirm, data: { hideHeader: true } }
];
