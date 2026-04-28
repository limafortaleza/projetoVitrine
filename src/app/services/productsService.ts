import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class ProductsService {
  http = inject(HttpClient);

  apiUrl = 'https://fakestoreapi.com/products';


  getProducts() {
    return this.http.get<any[]>(this.apiUrl);

  }

  getProductById(id: number) {
    return this.http.get<any>(`${this.apiUrl}/${id}`);

  }
}
