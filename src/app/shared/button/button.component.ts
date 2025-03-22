import { NgClass } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
	selector: 'app-button',
	imports: [NgClass],
	templateUrl: './button.component.html',
	styleUrl: './button.component.css',
})
export class ButtonComponent {
	@Input() label: string = 'Clique aqui';
	@Input() btnClass: string = 'btn-primary';
	@Input() errorMessage: string = '';
	@Input() disabled: boolean = false;

	@Output() clicked = new EventEmitter<void>();

	onClick() {
		if (!this.disabled) {
			this.clicked.emit();
		}
	}
}
