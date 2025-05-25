import { Component } from '@angular/core';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent {
  cartItems = [
    { nome: 'Produto 1', preco: 100, quantidade: 2 },
    { nome: 'Produto 2', preco: 50, quantidade: 1 }
  ];

  calcularTotal(): number {
    return this.cartItems.reduce((total, item) => total + item.preco * item.quantidade, 0);
  }

  removerDoCarrinho(item: any): void {
    this.cartItems = this.cartItems.filter(i => i !== item);
  }

  finalizarCompra(): void {
    alert('Compra finalizada!');
    this.cartItems = [];
  }
}
