import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IUserRegister } from '../../shared/interfaces';
import { UserService } from '../../core/profile';
import { Router } from '@angular/router';

@Component({
	standalone: true,
	selector: 'app-profile',
	imports: [CommonModule, FormsModule],
	templateUrl: './profile.component.html',
	styleUrls: ['./profile.component.css'],
})
export class ProfileComponent implements OnInit {
	user: IUserRegister = {
		name: '',
		lastName: '',
		email: '',
		cpf: '',
		password: '',
		passwordRetry: '',
		foto: '',
	};
	mostrarSenha = false;
	novaSenha = '';
	fotoBase64 = '';

	constructor(private profileService: UserService, private router: Router) {}

	ngOnInit(): void {
		const emailLogado = this.profileService.usuarioLogadoEmail;
		if (!emailLogado) {
			alert('Usuário não logado.');
			this.router.navigate(['/login']);
			return;
		}

		this.profileService.listar().subscribe({
			next: (user) => {
				const encontrado = user.find(
					(u) => u.email.toLowerCase() === emailLogado.toLowerCase()
				);
				if (encontrado) {
					this.user = { ...encontrado, passwordRetry: encontrado.password };
				}
			},
			error: () => alert('Erro ao carregar os dados do perfil.'),
		});
	}

	mostrarCampoSenha(): void {
		this.mostrarSenha = true;
	}

	salvarSenha(): void {
		if (this.novaSenha.trim().length < 6) {
			alert('A senha deve conter pelo menos 6 caracteres.');
			return;
		}

		this.user.password = this.novaSenha;
		this.user.passwordRetry = this.novaSenha;

		this.profileService.editar(this.user).subscribe({
			next: () => {
				alert('Senha alterada com sucesso!');
				this.mostrarSenha = false;
				this.novaSenha = '';
			},
			error: () => {
				alert('Erro ao atualizar a senha.');
			},
		});
	}

	trocarFoto(event: Event): void {
		const input = event.target as HTMLInputElement;
		if (input.files && input.files[0]) {
			const reader = new FileReader();
			reader.onload = () => {
				this.fotoBase64 = reader.result as string;
				const img = document.getElementById('fotoPerfil') as HTMLImageElement;
				if (img) {
					img.src = this.fotoBase64;
				}
			};
			reader.readAsDataURL(input.files[0]);
		}
	}

	abrirInputFoto(): void {
		const input = document.getElementById('inputFoto') as HTMLInputElement;
		if (input) {
			input.click();
		}
	}
}
