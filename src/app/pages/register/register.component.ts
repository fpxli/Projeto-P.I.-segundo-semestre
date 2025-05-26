import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonComponent } from '../../shared/button/button.component';
import { InputComponent } from '../../shared/input/input.component';
import { IUserRegister } from '../../shared/interfaces';
import { ValidatorsService } from '../../service/validators.service';

@Component({
	selector: 'app-register',
	imports: [FormsModule, ButtonComponent, InputComponent],
	templateUrl: './register.component.html',
	styleUrl: './register.component.css',
})
export class RegisterComponent {
	user: IUserRegister = {
		name: '',
		lastName: '',
		cpf: '',
		email: '',
		password: '',
		passwordRetry: '',
	};
	errorMessage!: string;
	cpfError!: string;
	emailError!: string;
	passwordRepeatError!: string;

	constructor(public validators: ValidatorsService) {}

	onCpfChange(cpf: string) {
		this.cpfError = this.validators.validarCPF(cpf);
	}

	onEmailChange(email: string) {
		this.emailError = this.validators.validarEmail(email);
	}

	onPasswordRetryChange(passwordRetry: string) {
		if (this.user.password != passwordRetry) {
			this.passwordRepeatError = 'Senhas não conferem';
		} else {
			this.passwordRepeatError = '';
		}
	}

	get cpfIsInvalid(): boolean {
		return this.validators.validarCPF(this.user.cpf) == '';
	}

	get emailIsInvalid(): boolean {
		return this.validators.validarEmail(this.user.email) == '';
	}

	get passwordIsDisabled(): boolean {
		if (this.emailError !== '' || this.cpfError !== '') {
			return true;
		}
		if (
			this.user.email.trim() === '' ||
			this.user.cpf === '' ||
			this.user.name.trim() === '' ||
			this.user.lastName.trim() === ''
		) {
			return true;
		}
		return false;
	}

	get loginIsDisabled(): boolean {
		if (this.passwordRepeatError !== '') {
			return true;
		}
		if (this.user.email.trim() === '' || this.user.password.trim() === '') {
			return true;
		}
		return false;
	}

	cadastrar() {
		if (
			this.emailIsInvalid ||
			this.cpfIsInvalid ||
			this.user.password !== this.user.passwordRetry
		) {
			return;
		}
		this.errorMessage = '';
		console.log('salvar');
		console.log(this.user.email);
		localStorage.setItem('userProfile', JSON.stringify(this.user));

	}
	
}
