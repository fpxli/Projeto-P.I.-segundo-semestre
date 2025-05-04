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
  styleUrl: './register-product.component.css'
})
export class RegisterProductComponent {

  titulo = 'Cadastro de Produtos';

  produtoId?: number;
  produto: Produto = {} as Produto;

  constructor(
    private service: ProdutoService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.produtoId = Number(this.route.snapshot.params['id']);
    console.log('Buscando produto com id:', this.produtoId);
    if (this.produtoId) {
      service.buscarPorId(this.produtoId).subscribe(produto => {
        if (produto) {
          this.produto.id = produto.id;
          this.produto.nome = produto.nome;
          this.produto.descricao = produto.descricao;
          this.produto.preco = produto.preco;
          this.produto.categoria = produto.categoria;
          this.produto.estoque = produto.estoque;
        }
      })
    }
  }

  submeter() {
    console.log('submeter() chamado com:', this.produto);
    if (this.produtoId) {
      this.service.editar(this.produto).subscribe(() => {
        this.router.navigate(['listagem']);
      })
    } else {
      this.service.incluir(this.produto).subscribe(() => {
        this.router.navigate(['listagem']);
      })
    }
  }
}

