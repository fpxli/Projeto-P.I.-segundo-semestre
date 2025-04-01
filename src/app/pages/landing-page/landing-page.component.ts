import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
	selector: 'app-landing-page',
	imports: [],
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
}
