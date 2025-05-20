import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProdutoService } from '../../core/produto';
import { Produto } from '../../core/types/types';
import { CommonModule } from '@angular/common';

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
		private produtoService: ProdutoService
	) {}

	ngOnInit(): void {
		const id = Number(this.route.snapshot.paramMap.get('id'));
		if (id) {
			this.produtoService.buscarPorId(id).subscribe((p) => (this.produto = p));
		}
	}
}
