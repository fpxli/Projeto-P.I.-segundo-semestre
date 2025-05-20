import { Component } from '@angular/core';
import { ProdutoService } from '../../core/produto';
import { Produto } from '../../core/types/types';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
	selector: 'app-product-catalog',
	imports: [CommonModule, FormsModule,],
	templateUrl: './product-catalog.component.html',
	styleUrl: './product-catalog.component.css',
})
export class ProductCatalogComponent {
	filtro: string = '';
	produtos: Produto[] = [];


	constructor(private produtoService: ProdutoService,
		private router: Router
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
}
