export interface IUserLogin {
	email: string;
	password: string;
}

export interface IUserRegister extends IUserLogin {
	id?: number | string;
	name: string;
	lastName: string;
	cpf: string;
	passwordRetry: string;
	foto?: string;
}
