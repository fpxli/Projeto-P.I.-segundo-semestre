import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
	standalone: true,
	selector: 'app-home',
	templateUrl: './home.component.html',
	styleUrls: ['./home.component.css'],
	imports: [CommonModule, RouterModule, FormsModule],
})
export class HomeComponent {
	carrosselImagens = ['banner1.png', 'banner2.png', 'banner3.png'];
	currentSlide = 0;

	irParaSlide(index: number) {
		this.currentSlide = index;
	}
	categories = [
		{
			name: 'Mouses',
			image: 'mouse.png',
			route: '/produtos/mouses',
			sizeClass: 'tamanho-3',
		},
		{
			name: 'PCs completos',
			image: 'gabinete.png',
			route: '/produtos/PCS',
			sizeClass: 'tamanho-2',
		},
		{
			name: 'Headsets',
			image: 'headset.png',
			route: '/produtos/headsets',
			sizeClass: 'tamanho-3',
		},
		{
			name: 'Monitores',
			image: 'monitor.png',
			route: '/produtos/monitores',
			sizeClass: 'tamanho-3',
		},
		{
			name: 'Teclados',
			image: 'teclado.png',
			route: '/produtos/teclados',
			sizeClass: 'tamanho-2',
		},
		{
			name: 'Mousepads',
			image: 'mousepad.png',
			route: '/produtos/mousepad',
			sizeClass: 'tamanho-4',
		},
		{
			name: 'Hardware',
			image: 'gpu.png',
			route: '/produtos/hardware',
			sizeClass: 'tamanho-2',
		},
		{
			name: 'Pagamento',
			image: '',
			route: '',
			sizeClass: 'tamanho-pagamento',
			customComponent: 'pagamento',
		},
		{
			name: 'Interesse',
			image: '',
			route: '',
			sizeClass: 'tamanho-newsletter',
			customComponent: 'interesse',
		},
		{
			name: 'Newsletter',
			image: '',
			route: '',
			sizeClass: 'tamanho-newsletter',
			customComponent: 'newsletter',
		},
		{
			name: 'Sobre',
			image: '',
			route: '',
			sizeClass: 'tamanho-3',
			customComponent: 'sobre',
		},
	];
	beneficios = [
		{
			titulo: 'FRETE GRÁTIS',
			texto: 'Frete grátis em compras acima de R$250,00',
		},
		{ titulo: 'SUPORTE 24H', texto: 'Nossa equipe está disponível 24 horas.' },
		{
			titulo: 'GARANTIA ESTENDIDA',
			texto: 'Todos nossos produtos possuem 2 anos de garantia.',
		},
		{
			titulo: 'PEDIDOS RASTREÁVEIS',
			texto:
				'Você poderá rastrear seu pedido com atualização de informação em tempo real.',
		},
	];
	iconMap: Record<string, string> = {
		'FRETE GRÁTIS': 'fas fa-truck',
		'SUPORTE 24H': 'fas fa-headset',
		'GARANTIA ESTENDIDA': 'fas fa-shield-alt',
		'PEDIDOS RASTREÁVEIS': 'fas fa-box',
	};

	iconsPagamentos = [
		{ nome: 'Visa', src: 'assets/img/visa.png' },
		{ nome: 'Mastercard', src: 'assets/img/mastercard.png' },
		{ nome: 'Pix', src: 'assets/img/pix.png' },
		{ nome: 'Boleto', src: 'assets/img/boleto.png' },
	];

	constructor(private router: Router) {
		setInterval(() => this.nextSlide(), 8500);
	}

	nextSlide() {
		this.currentSlide = (this.currentSlide + 1) % this.carrosselImagens.length;
	}

	prevSlide() {
		this.currentSlide =
			(this.currentSlide - 1 + this.carrosselImagens.length) %
			this.carrosselImagens.length;
	}

	goToCategory(route: string) {
		this.router.navigate(['/catalogo']);
	}

	email: string = '';

	onSubmitNewsletter() {
		if (this.email) {
			alert(`Obrigado por se inscrever, ${this.email}!`);
			this.email = '';
		}
	}
}
