import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

@Component({
  standalone: true, 
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
  imports: [CommonModule, RouterModule] 
})
export class HomeComponent {
  carrosselImagens = [
    'banner1.jpg',
    'banner2.jpg',
    'banner3.jpg',
  ];
  currentSlide = 0;

  categories = [
    { name: 'Teclados', image: 'teclado.png', route: '/produtos/teclados' },
    { name: 'Mouses', image: 'mouse.png', route: '/produtos/mouses' },
    { name: 'Monitores', image: 'monitor.png', route: '/produtos/monitores' },
    { name: 'Headsets', image: 'headset.png', route: '/produtos/h eadsets' },
    { name: 'Hardware', image: 'gpu.png', route: '/produtos/hardware' },
    { name: 'PCs completos', image: 'gabinete.png', route: '/produtos/PCS' }
  ];

  constructor(private router: Router) {
    setInterval(() => this.nextSlide(), 8500);
  }

  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.carrosselImagens.length;
  }

  prevSlide() {
    this.currentSlide = (this.currentSlide - 1 + this.carrosselImagens.length) % this.carrosselImagens.length;
  }

  goToCategory(route: string) {
    this.router.navigateByUrl(route);
  }
}