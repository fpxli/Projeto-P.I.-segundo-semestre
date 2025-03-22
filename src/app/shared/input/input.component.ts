import { NgClass } from '@angular/common';
import { Component, Input, forwardRef } from '@angular/core';
import { NG_VALUE_ACCESSOR, ControlValueAccessor } from '@angular/forms';

@Component({
	selector: 'app-input',
	templateUrl: './input.component.html',
	styleUrls: ['./input.component.css'],
	imports: [NgClass],
	providers: [
		{
			provide: NG_VALUE_ACCESSOR,
			useExisting: forwardRef(() => InputComponent),
			multi: true,
		},
	],
})
export class InputComponent implements ControlValueAccessor {
	@Input() label?: string;
	@Input() type: string = 'text';
	@Input() placeholder: string = '';
	@Input() disabled: boolean = false;
	@Input() required: boolean = true;
	@Input() errorMessage: string = '';
	@Input() inputClass: string = 'default-input';

	value: string = '';

	onChange: (value: string) => void = () => {};
	onTouched: () => void = () => {};

	writeValue(value: string): void {
		this.value = value;
	}

	registerOnChange(fn: (value: string) => void): void {
		this.onChange = fn;
	}

	registerOnTouched(fn: () => void): void {
		this.onTouched = fn;
	}

	handleInput(event: Event) {
		const inputElement = event.target as HTMLInputElement;
		this.value = inputElement.value;
		this.onChange(this.value);
	}
}
