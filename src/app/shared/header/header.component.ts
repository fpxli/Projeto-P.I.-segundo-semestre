import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
	selector: 'app-header',
	imports: [RouterLink,CommonModule],
	templateUrl: './header.component.html',
	styleUrl: './header.component.css',
})
export class HeaderComponent {
	
	showLogo: boolean = true;

	labelsMenu = [
		{ label: 'Home', link: '/' },
		{ label: 'Cadastro', link: '/cadastro' },
		{ label: 'Login', link: '/login' },
		{ label: 'Sobre', link: '/sobre' },
		{ label: 'Perfil', link: '/perfil' },
		{ label: 'Carrinho', link: '/carrinho' },
		{ label: 'Catalogo', link: '/catalogo' },
	];

	
}
