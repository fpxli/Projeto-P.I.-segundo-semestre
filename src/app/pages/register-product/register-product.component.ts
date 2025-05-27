import { Component } from '@angular/core';
import { Produto } from '../../core/types/types';
import { ProdutoService } from '../../core/produto';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
	selector: 'app-register-product',
	imports: [CommonModule, FormsModule, RouterModule],
	templateUrl: './register-product.component.html',
	styleUrl: './register-product.component.css',
})
export class RegisterProductComponent {
	titulo = 'Cadastro de Produtos';
	produtoId?: number;
	produto: Produto = {} as Produto;
	erros: string[] = [];

	constructor(
		private service: ProdutoService,
		private router: Router,
		private route: ActivatedRoute
	) {
		this.produtoId = Number(this.route.snapshot.params['id']);
		console.log('Buscando produto com id:', this.produtoId);
		if (this.produtoId) {
			service.buscarPorId(this.produtoId).subscribe((produto) => {
				if (produto) {
					this.produto.id = produto.id;
					this.produto.nome = produto.nome;
					this.produto.descricao = produto.descricao;
					this.produto.preco = produto.preco;
					this.produto.categoria = produto.categoria;
					this.produto.estoque = produto.estoque;
					this.produto.imagem = produto.imagem;
					this.produto.imagemBase64 = produto.imagemBase64;
				}
			});
		}
	}

	submeter() {
		this.erros = [];

		if (!this.produto.nome || this.produto.nome.trim().length < 2) {
			this.erros.push(
				'O nome do produto é obrigatório e deve ter ao menos 2 caracteres.'
			);
		}

		if (!this.produto.descricao || this.produto.descricao.trim().length < 5) {
			this.erros.push(
				'A descrição é obrigatória e deve ter ao menos 5 caracteres.'
			);
		}

		if (this.produto.preco === undefined || this.produto.preco <= 0) {
			this.erros.push('O preço deve ser um número positivo maior que zero.');
		}

		if (!this.produto.categoria || this.produto.categoria.trim().length < 3) {
			this.erros.push(
				'A categoria é obrigatória e deve ter ao menos 3 caracteres.'
			);
		}

		if (this.produto.estoque === undefined || this.produto.estoque < 0) {
			this.erros.push('O estoque deve ser zero ou um número positivo.');
		}

		if (!this.produto.imagemBase64) {
			this.erros.push('É necessário selecionar uma imagem do produto.');
		}

		if (this.erros.length > 0) {
			return; // Interrompe o envio se houver erros
		}

		if (this.produtoId) {
			this.service.editar(this.produto).subscribe(() => {
				this.router.navigate(['listagem']);
			});
		} else {
			this.service.incluir(this.produto).subscribe(() => {
				this.router.navigate(['listagem']);
			});
		}
	}

	onFileSelected(event: Event) {
		const input = event.target as HTMLInputElement;
		if (!input.files?.length) return;

		const file = input.files[0];
		const reader = new FileReader();

		reader.onload = () => {
			this.produto.imagemBase64 = reader.result as string;
			this.produto.imagem = undefined; // opcional: limpar a url fixa se carregou base64
		};

		reader.readAsDataURL(file);
	}
}
