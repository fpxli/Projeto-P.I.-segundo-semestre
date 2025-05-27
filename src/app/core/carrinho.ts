import { Injectable } from '@angular/core';
import { Carrinho } from './types/types';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
	providedIn: 'root',
})
export class CarrinhoService {
	private readonly API = 'http://localhost:3000/carrinho';

	constructor(private http: HttpClient) {}

	listar(): Observable<Carrinho[]> {
		return this.http.get<Carrinho[]>(this.API);
	}

	incluir(carrinho: Carrinho): Observable<Carrinho> {
		return this.http.post<Carrinho>(this.API, carrinho);
	}

	editar(carrinho: Carrinho): Observable<Carrinho> {
		const url = `${this.API}/${carrinho.id}`;
		return this.http.put<Carrinho>(url, carrinho);
	}

	buscarPorId(id: number): Observable<Carrinho | undefined> {
		return this.http.get<Carrinho>(this.API + `/${id}`);
	}

	excluir(id: number): Observable<Carrinho> {
		return this.http.delete<Carrinho>(this.API + `/${id}`);
	}
}
