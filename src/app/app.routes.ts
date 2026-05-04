import { Routes} from '@angular/router';
import { ProductList } from './components/product-list/product-list';
import { Details } from './components/details/details';
import { Checkout } from './components/checkout/checkout';



export const routes: Routes = [
  { path: '', component: ProductList },
  { path: 'produto/:id', component: Details }, //nova rota
  { path: 'checkout', component: Checkout }
];
