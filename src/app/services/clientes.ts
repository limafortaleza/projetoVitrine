import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Clientes {
  private clientes = new BehaviorSubject<any[]>([]);
  clientes$ = this.clientes.asObservable();

  setClientes(clientes: any[]) {
    this.clientes.next(clientes);
  }

  getClientes() {
    return this.clientes.value;
  }
}
