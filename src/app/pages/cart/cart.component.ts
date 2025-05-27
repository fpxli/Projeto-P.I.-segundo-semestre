import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { CarrinhoService } from '../../core/carrinho';
import { Carrinho } from '../../core/types/types';
import { ProdutoService } from '../../core/produto';
import { Router } from '@angular/router';
import { ButtonComponent } from '../../shared/button/button.component';

@Component({
	selector: 'app-cart',
	templateUrl: './cart.component.html',
	imports: [CommonModule, ButtonComponent],
	styleUrls: ['./cart.component.css'],
})
export class CartComponent {
	cartItems!: Carrinho[];

	constructor(
		private carrinhoService: CarrinhoService,
		private produtoService: ProdutoService,
		private router: Router
	) {}

	ngOnInit(): void {
		this.carregarCarrinho();
	}

	carregarCarrinho(): void {
		this.carrinhoService.listar().subscribe((res) => {
			this.cartItems = res;
		});
	}

	calcularTotal(): number {
		return this.cartItems.reduce(
			(total, item) => total + item.price * item.quantidade,
			0
		);
	}

	removerDoCarrinho(item: Carrinho): void {
		this.carrinhoService.excluir(item.id as number).subscribe(() => {
			this.carregarCarrinho(); // Atualiza a lista após remover
		});

		this.produtoService.buscarPorId(item.productId).subscribe((produto) => {
			if (!produto || !produto.estoque || produto.estoque == 0) {
				return;
			}
			produto.estoque += 1;
			this.produtoService.editar(produto).subscribe();
		});
	}

	finalizarCompra(): void {
		alert('Compra finalizada!');
		this.cartItems = [];
	}
}
