import { Component } from '@angular/core';
import { ProdutoService } from '../../core/produto';
import { Carrinho, Produto } from '../../core/types/types';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CarrinhoService } from '../../core/carrinho';

@Component({
	selector: 'app-product-catalog',
	imports: [CommonModule, FormsModule],
	templateUrl: './product-catalog.component.html',
	styleUrl: './product-catalog.component.css',
})
export class ProductCatalogComponent {
	filtro: string = '';
	produtos: Produto[] = [];

	constructor(
		private produtoService: ProdutoService,
		private router: Router,
		private carrinhoService: CarrinhoService
	) {}

	ngOnInit(): void {
		this.produtoService.listar().subscribe((res) => {
			this.produtos = res;
		});
	}

	produtosFiltrados() {
		return this.produtos.filter((prod) =>
			prod.nome.toLowerCase().includes(this.filtro.toLowerCase())
		);
	}

	verDetalhes(id: number) {
		this.router.navigate(['/produto', id]);
	}

	adicionarCarrinho(id: number) {
		this.produtoService.buscarPorId(id).subscribe((produto) => {
			if (!produto || !produto.estoque || produto.estoque == 0) {
				return;
			}
			produto.estoque -= 1;
			this.produtoService.editar(produto).subscribe(() => {});

			this.carrinhoService.listar().subscribe((res) => {
				let idCart = 1;

				if (res && res.length > 0) {
					const ids = res
						.map((item) => item.id)
						.filter((id): id is number => id !== undefined);
					if (ids.length > 0) {
						const maxId = Math.max(...ids);
						idCart = maxId + 1;
					}
				}

				const newItemCart: Carrinho = {
					customerId: 1,
					productId: id,
					quantidade: 1,
					nome: produto.nome,
					price: produto.preco,
					id: `${idCart}`,
				};

				this.carrinhoService.incluir(newItemCart).subscribe(() => {
					console.log('Item adicionado ao carrinho com id:', idCart);
				});
			});
		});
	}
}
