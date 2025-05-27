import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonComponent } from '../../shared/button/button.component';
import { InputComponent } from '../../shared/input/input.component';
import { IUserRegister } from '../../shared/interfaces';
import { ValidatorsService } from '../../service/validators.service';
import { UserService } from '../../core/profile';
import { Router, RouterModule } from '@angular/router';

@Component({
	selector: 'app-register',
	imports: [FormsModule, ButtonComponent, InputComponent,RouterModule],
	templateUrl: './register.component.html',
	styleUrl: './register.component.css',
})
export class RegisterComponent {

	
	backgroundImageUrl = 'url("fundoregistro2.jpg")';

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

	constructor(
		public validators: ValidatorsService,
		private profileService: UserService,
		private router: Router
	) {}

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
		return this.validators.validarCPF(this.user.cpf) !== '';
	}

	get emailIsInvalid(): boolean {
		return this.validators.validarEmail(this.user.email) !== '';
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

	cadastrar(_: any) {
		if (
			this.emailIsInvalid ||
			this.cpfIsInvalid ||
			this.user.password !== this.user.passwordRetry
		) {
			this.errorMessage = 'Preencha os campos corretamente.';
			return;
		}

		this.errorMessage = '';

		this.profileService.listar().subscribe({
			next: (user) => {
				const emailJaRegistrado = user.some(
					(user) => user.email.toLowerCase() === this.user.email.toLowerCase()
				);

				const cpfJaRegistrado = user.some((user) => user.cpf === this.user.cpf);

				if (cpfJaRegistrado) {
					this.errorMessage = 'Este CPF já está registrado.';
					return;
				}

				if (emailJaRegistrado) {
					this.errorMessage = 'Este e-mail já está registrado.';
					return;
				}

				let idCart = 1;

				if (user && user.length > 0) {
					const ids = user
						.map((item) => item.id)
						.filter((id): id is number => id !== undefined);
					if (ids.length > 0) {
						const maxId = Math.max(...ids);
						idCart = maxId + 1;
					}
				}

				this.user.id = `${idCart}`;

				this.profileService.incluir(this.user).subscribe({
					next: () => {
						console.log('Usuário cadastrado com sucesso!');

						this.user = {
							name: '',
							lastName: '',
							cpf: '',
							email: '',
							password: '',
							passwordRetry: '',
						};
						this.cpfError = '';
						this.emailError = '';
						this.passwordRepeatError = '';

						setTimeout(() => {
							this.router.navigate(['/login']);
						}, 1000);
					},
					error: (err) => {
						this.errorMessage = 'Erro ao cadastrar usuário. Tente novamente.';
						console.error(err);
					},
				});
			},
			error: (err) => {
				this.errorMessage = 'Erro ao verificar e-mail. Tente novamente.';
				console.error(err);
			},
		});
	}
}

