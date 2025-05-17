import { Component } from '@angular/core';
import { ProdutoService } from '../../core/produto';
import { Produto } from '../../core/types/types';
import { CommonModule } from '@angular/common';

@Component({
	selector: 'app-product-catalog',
	imports: [CommonModule],
	templateUrl: './product-catalog.component.html',
	styleUrl: './product-catalog.component.css',
})
export class ProductCatalogComponent {
	produtos: Produto[] = [];

	constructor(private produtoService: ProdutoService) {}

	ngOnInit(): void {
		this.produtoService.listar().subscribe((res) => {
			this.produtos = res;
		});
	}
}
