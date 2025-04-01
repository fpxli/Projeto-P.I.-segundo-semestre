import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';   

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css'],
  standalone: true,
  imports: [FormsModule, CommonModule], 
})
export class CartComponent {
  products = [
    { id: 1, name: 'Processador Intel Core i7', dsc: 'Processador de 8 núcleos, 16 threads, 3.6 GHz', price: 1200 },
    { id: 2, name: 'Placa-mãe ASUS ROG', dsc: 'Placa-mãe para overclock, com suporte para 64GB de RAM', price: 800 },
    { id: 3, name: 'Memória RAM Corsair Vengeance', dsc: '16GB (2x8GB) DDR4 3200MHz', price: 350 },
    { id: 4, name: 'Placa de Vídeo NVIDIA GTX 1660', dsc: 'Placa de vídeo com 6GB de VRAM GDDR5', price: 1500 },
    { id: 5, name: 'SSD Kingston A2000', dsc: 'SSD de 500GB NVMe', price: 350 },
    { id: 6, name: 'Fonte Corsair 650W', dsc: 'Fonte de alimentação de 650W, certificação 80 Plus Bronze', price: 300 },
    { id: 7, name: 'Gabinete Cooler Master', dsc: 'Gabinete ATX com excelente ventilação', price: 250 },
    { id: 8, name: 'Monitor Dell 24"', dsc: 'Monitor Full HD 75Hz', price: 700 },
  ];

  newProduct = { id: 0, name: '', dsc: '', price: 0 };
  isAdding = false;

  addProduct() {
    if (this.newProduct.name && this.newProduct.dsc && this.newProduct.price > 0) {
      this.newProduct.id = this.products.length + 1;
      this.products.push({ ...this.newProduct });
      this.isAdding = false;
      this.newProduct = { id: 0, name: '', dsc: '', price: 0 };
    }
  }

  deleteProduct(id: number) {
    this.products = this.products.filter(p => p.id !== id);
  }

  openAddProduct() {
    this.isAdding = true;
  }

  cancelAdd() {
    this.isAdding = false;
  }
}
