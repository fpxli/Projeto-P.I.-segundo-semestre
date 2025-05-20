import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router'; 
import { ButtonComponent } from '../../shared/button/button.component';
import { InputComponent } from '../../shared/input/input.component';
import { IUserLogin } from '../../shared/interfaces';
import { ValidatorsService } from '../../service/validators.service';

@Component({
	selector: 'app-login',
	standalone: true,
	imports: [FormsModule, ButtonComponent, InputComponent,RouterModule],
	templateUrl: './login.component.html',
	styleUrls: ['./login.component.css'],
})
export class LoginComponent {
	user: IUserLogin = {
		email: '',
		password: '',
	};
	emailError!: string;

	constructor(
		public validators: ValidatorsService,
		private router: Router 
	) {}

	onEmailChange(email: string) {
		this.emailError = this.validators.validarEmail(email);
	}

	get passwordIsDisabled(): boolean {
		return this.emailError !== '' || this.user.email.trim() === '';
	}

	get emailIsInvalid(): boolean {
		return this.validators.validarEmail(this.user.email) == '';
	}

	get loginIsDisabled(): boolean {
		return (
			this.emailError !== '' ||
			this.user.email.trim() === '' ||
			this.user.password.trim() === ''
		);
	}

	salvar() {
		
		if (this.user.email === 'admin@ad.com' && this.user.password === '123') {
			console.log('Login bem-sucedido');
			this.router.navigate(['/listagem']); 
		} else {
			alert('Email ou senha incorretos!');
		}
		
		if (this.emailIsInvalid) {
			return;
		}

		
	}
}
