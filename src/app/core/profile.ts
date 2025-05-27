import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { IUserRegister } from '../shared/interfaces';

@Injectable({
	providedIn: 'root',
})
export class UserService {
	private readonly API = 'http://localhost:3000/profiles';
	public usuarioLogadoEmail: string = '';

	constructor(private http: HttpClient) {}

	listar(): Observable<IUserRegister[]> {
		return this.http.get<IUserRegister[]>(this.API);
	}

	incluir(user: IUserRegister): Observable<IUserRegister> {
		return this.http.post<IUserRegister>(this.API, user);
	}

	editar(user: IUserRegister): Observable<IUserRegister> {
		const url = `${this.API}/${user.id}`;
		return this.http.put<IUserRegister>(url, user);
	}

	buscarPorId(id: number): Observable<IUserRegister | undefined> {
		return this.http.get<IUserRegister>(this.API + `/${id}`);
	}

	excluir(id: number): Observable<IUserRegister> {
		return this.http.delete<IUserRegister>(this.API + `/${id}`);
	}
}
