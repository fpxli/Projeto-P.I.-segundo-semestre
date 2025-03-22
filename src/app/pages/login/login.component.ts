import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonComponent } from '../../shared/button/button.component';
import { InputComponent } from '../../shared/input/input.component';
import { IUserLogin } from '../../shared/interfaces';
import { ValidatorsService } from '../../service/validators.service';

@Component({
	selector: 'app-login',
	imports: [FormsModule, ButtonComponent, InputComponent],
	templateUrl: './login.component.html',
	styleUrls: ['./login.component.css'],
})
export class LoginComponent {
	user: IUserLogin = {
		email: '',
		password: '',
	};
	emailError!: string;

	constructor(public validators: ValidatorsService) {}

	onEmailChange(email: string) {
		this.emailError = this.validators.validarEmail(email);
	}

	get passwordIsDisabled(): boolean {
		return this.user.email.trim() === '';
	}

	get emailIsInvalid(): boolean {
		return this.user.email.trim() === '' || !this.user.email.includes('@');
	}

	get loginIsDisabled(): boolean {
		return this.user.email.trim() === '' || this.user.password.trim() === '';
	}

	salvar() {
		if (this.emailIsInvalid) {
			return;
		}
		console.log('salvar');
		console.log(this.user.email);
	}
}
