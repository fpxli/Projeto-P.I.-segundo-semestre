import { Component } from '@angular/core';
import { ButtonComponent } from '../../shared/button/button.component';

@Component({
	selector: 'app-about',
	templateUrl: './about.component.html',
	styleUrls: ['./about.component.css'],
	imports: [ButtonComponent],
})
export class AboutComponent {
	goToContato(): void {
		window.location.href = '/contato';
	}
}
