import { Component } from '@angular/core';

@Component({
	selector: 'app-landing-page',
	imports: [],
	templateUrl: './landing-page.component.html',
	styleUrl: './landing-page.component.css',
})
export class LandingPageComponent {
	title = 'Loja';
	voucherCode = 'PRIMEIRA10';
	mostrarPromo = true;

	botaoPromocao() {
		this.mostrarPromo = !this.mostrarPromo;
	}
}
