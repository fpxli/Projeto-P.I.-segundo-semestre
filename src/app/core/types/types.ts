export interface Produto {
	id?: number;
	nome: string;
	descricao: string;
	preco: number;
	categoria: string;
	estoque: number;
}

export interface Carrinho {
	id?: number | string;
	customerId: number;
	productId: number;
	quantidade: number;
	nome: string;
	price: number;
}
