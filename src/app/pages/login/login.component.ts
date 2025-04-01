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
		if (this.emailError !== '') {
			return true;
		}
		if (this.user.email.trim() === '') {
			return true;
		}
		return false;
	}

	get emailIsInvalid(): boolean {
		return this.validators.validarEmail(this.user.email) == '';
	}

	get loginIsDisabled(): boolean {
		if (this.emailError !== '') {
			return true;
		}
		if (this.user.email.trim() === '' || this.user.password.trim() === '') {
			return true;
		}
		return false;
	}

	salvar() {
		if (this.emailIsInvalid) {
			return;
		}
		console.log('salvar');
		console.log(this.user.email);
	}
}
