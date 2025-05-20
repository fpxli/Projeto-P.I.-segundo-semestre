import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
	selector: 'app-header',
	imports: [RouterLink, CommonModule],
	templateUrl: './header.component.html',
	styleUrl: './header.component.css',
})
export class HeaderComponent {
	ngOnInit() {
		console.log(
			'labelsMenu:',
			this.labelsMenu.map((i) => i.label)
		);
	}
	showLogo: boolean = true;

	labelsMenu = [
		{ label: 'Home', link: '/home' },
		{ label: 'Cadastro', link: '/cadastro' },
		{ label: 'Login', link: '/login' },
		{ label: 'Sobre', link: '/sobre' },
		{ label: 'Perfil', link: '/perfil' },
		{ label: 'Carrinho', link: '/carrinho' },
		{ label: 'Catalogo', link: '/catalogo' },
	];

	// Icones de cada campo do labelsMenu = [
	iconMap: Record<string, string> = {
		Home: 'fas fa-home',
		Cadastro: 'fas fa-user-plus',
		Login: 'fas fa-user',
		Sobre: 'fas fa-info-circle',
		Perfil: 'fas fa-circle-user',
		Carrinho: 'fas fa-shopping-cart',
		Catalogo: 'fas fa-store',
	};
}
