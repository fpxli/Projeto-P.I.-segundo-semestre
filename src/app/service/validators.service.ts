import { Injectable } from '@angular/core';

@Injectable({
	providedIn: 'root',
})
export class ValidatorsService {
	constructor() {}

	validarCPF(userCPF: string): string {
		const cpf = userCPF.replace(/[^\d]/g, '');

		if (cpf.length > 11 || cpf.length < 11) {
			return 'CPF inválido! Precisa ter 11 dígitos.';
		}

		if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) {
			return 'CPF inválido! Verifique e tente novamente.';
		}

		let soma = 0;
		let resto: number;
		for (let i = 0; i < 9; i++) {
			soma += parseInt(cpf.charAt(i)) * (10 - i);
		}
		resto = (soma * 10) % 11;
		if (resto === 10 || resto === 11) {
			resto = 0;
		}

		if (resto !== parseInt(cpf.charAt(9))) {
			return 'CPF inválido!';
		}

		soma = 0;
		for (let i = 0; i < 10; i++) {
			soma += parseInt(cpf.charAt(i)) * (11 - i);
		}
		resto = (soma * 10) % 11;
		if (resto === 10 || resto === 11) {
			resto = 0;
		}
		if (resto !== parseInt(cpf.charAt(10))) {
			return 'CPF inválido!';
		}

		return '';
	}

	validarEmail(userEmail: string): string {
		const email = userEmail.trim();

		const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

		if (!email) {
			return 'O e-mail não pode ser vazio!';
		}

		if (!emailRegex.test(email)) {
			return 'E-mail inválido! Verifique e tente novamente.';
		}

		return '';
	}
}
