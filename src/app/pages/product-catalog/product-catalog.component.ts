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
	minPreco: number | null = null;
	maxPreco: number | null = null;
	categoriaSelecionada: string = '';
	categorias: string[] = [];
	produtos: Produto[] = [];

	constructor(
		private produtoService: ProdutoService,
		private router: Router,
		private carrinhoService: CarrinhoService
	) {}

	ngOnInit(): void {
		this.produtoService.listar().subscribe((res: Produto[]) => {
			this.produtos = res;

			console.log('Produtos recebidos:', res);

			this.categorias = [...new Set(res.map((p) => p.categoria ?? ''))].filter(
				(c): c is string => c !== ''
			);
		});
	}

	produtosFiltrados(): Produto[] {
		return this.produtos.filter((prod) => {
			const nomeMatch = prod.nome
				.toLowerCase()
				.includes(this.filtro.toLowerCase());
			const precoMinMatch =
				this.minPreco == null || prod.preco >= this.minPreco;
			const precoMaxMatch =
				this.maxPreco == null || prod.preco <= this.maxPreco;
			const categoriaMatch =
				!this.categoriaSelecionada ||
				prod.categoria === this.categoriaSelecionada;

			return nomeMatch && precoMinMatch && precoMaxMatch && categoriaMatch;
		});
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
