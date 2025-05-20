import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
	selector: 'app-landing-page',
	imports: [CommonModule],
	templateUrl: './landing-page.component.html',
	styleUrls: ['./landing-page.component.css'],
})
export class LandingPageComponent {
	title = 'Loja';
	voucherCode = 'PRIMEIRA10';
	mostrarPromo = true;

	constructor(private router: Router) {}

	buttonPromo() {
		this.mostrarPromo = !this.mostrarPromo;
		this.router.navigate(['/cadastro']);
	}
banners = [
  { titulo: 'Frete Grátis', texto: 'Frete grátis para região sul e sudeste, ou para todo o Brasil em compras acima de R$250,00' },
  { titulo: 'Suporte 24h', texto: 'Nossa equipe está disponível 24 horas, todos os dias da semana, prontos para atendê-lo' },
  { titulo: 'Garantia Estendida', texto: 'Todos nossos produtos possuem 1 ano de garantia fornecida pelos fabricantes, e adicionamos mais 1' },
  { titulo: 'Pedidos rastreáveis', texto: 'Desde nossa sede, você poderá rastrear seu pedido com atualização de informação em tempo real' }
];
}