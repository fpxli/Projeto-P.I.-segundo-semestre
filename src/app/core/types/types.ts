export interface Produto {
	id?: number;
	nome: string;
	descricao: string;
	preco: number;
	categoria: string;
	estoque: number;
	imagem?: string; // Caminho para imagem fixa (ex: "assets/img/monitor.jpg")
	imagemBase64?: string; // Imagem em base64 (upload)
}
