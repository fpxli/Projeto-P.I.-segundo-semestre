import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ButtonComponent } from '../../shared/button/button.component';
import { InputComponent } from '../../shared/input/input.component';
import { IUserLogin } from '../../shared/interfaces';
import { ValidatorsService } from '../../service/validators.service';
import { UserService } from '../../core/profile';

@Component({
	selector: 'app-login',
	standalone: true,
	imports: [FormsModule, ButtonComponent, InputComponent, RouterModule,],
	templateUrl: './login.component.html',
	styleUrls: ['./login.component.css'],
})
export class LoginComponent {
	backgroundImageUrl = 'url("fundoregistro3.jpg")';

	user: IUserLogin = {
		email: '',
		password: '',
	};
	emailError!: string;

	constructor(
		public validators: ValidatorsService,
		private router: Router,
		private profileService: UserService
	) {}

	onEmailChange(email: string) {
		this.emailError = this.validators.validarEmail(email);
	}

	get passwordIsDisabled(): boolean {
		return this.emailError !== '' || this.user.email.trim() === '';
	}

	get emailIsInvalid(): boolean {
		return this.validators.validarEmail(this.user.email) !== '';
	}

	get loginIsDisabled(): boolean {
		return (
			this.emailError !== '' ||
			this.user.email.trim() === '' ||
			this.user.password.trim() === ''
		);
	}

	salvar() {
		if (
			this.emailIsInvalid ||
			this.user.email.trim() === '' ||
			this.user.password.trim() === ''
		) {
			alert('Preencha os campos corretamente.');
			return;
		}

		this.profileService.listar().subscribe({
			next: (users) => {
				const validUsers = users.find(
					(u) =>
						u.email.toLowerCase() === this.user.email.toLowerCase() &&
						u.password === this.user.password
				);

				if (
					this.user.email === 'admin@ad.com' &&
					this.user.password === '123'
				) {
					console.log('Login admin bem-sucedido');
					this.profileService.usuarioLogadoEmail = this.user.email;
					this.router.navigate(['/listagem']);
					return;
				}

				if (validUsers) {
					console.log('Login bem-sucedido');
					this.profileService.usuarioLogadoEmail = this.user.email;
					this.router.navigate(['/catalogo']);
				} else {
					alert('E-mail ou senha incorretos!');
				}
			},
			error: (err) => {
				alert('Erro ao verificar login. Tente novamente mais tarde.');
				console.error(err);
			},
		});
	}
}
