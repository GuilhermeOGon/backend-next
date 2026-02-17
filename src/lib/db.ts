export type Torneio = {
    id: number;
    nome: string;
    descricao: string;
}

export let torneios: Torneio[] = [];

let idAtual = 1;

export function criarTorneio(nome: string, descricao: string){
    const novo = {
        id: idAtual++,
        nome,
        descricao
    };

    torneios.push(novo);
    return novo;
}