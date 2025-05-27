import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProdutoService } from '../../core/produto';
import { Produto, Carrinho } from '../../core/types/types';
import { CommonModule } from '@angular/common';
import { CarrinhoService } from '../../core/carrinho';

@Component({
	selector: 'app-product-detail',
	imports: [CommonModule],
	templateUrl: './product-detail.component.html',
	styleUrl: './product-detail.component.css',
})
export class ProductDetailComponent {
	produto?: Produto;

	constructor(
		private route: ActivatedRoute,
		private produtoService: ProdutoService,
		private carrinhoService: CarrinhoService
	) {}

	ngOnInit(): void {
		const id = Number(this.route.snapshot.paramMap.get('id'));
		if (id) {
			this.produtoService.buscarPorId(id).subscribe((p) => (this.produto = p));
		}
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
