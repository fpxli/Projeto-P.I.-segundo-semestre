import { Component,} from '@angular/core';
import { ButtonComponent } from '../../shared/button/button.component';


@Component({
  selector: 'app-about',
  imports: [ButtonComponent],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent {
	goToContato(): void {
		window.location.href = '/contato';
	}
}
