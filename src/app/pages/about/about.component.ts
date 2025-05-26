import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent {
  goToContato(): void {
    window.location.href = '/contato'; // ou use Angular Router se preferir
  }
}
