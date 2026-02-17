"use client"

import { useEffect, useState } from "react";
import { useRouter } from "next/router";

export default function Editar({ params }: any){
    const router = useRouter();
    
    const [nome, setNome] = useState("");
    const [descricao, setDescricao] = useState("");

    useEffect(() => {
        async function carregar() {
            const resposta = await fetch('/api/torneios/${params.id}');
            const data = await resposta.json();

            setNome(data.nome);
            setDescricao(data.descricao);
        }

        carregar();
    }, []);

    async function salvar(event: any) {
        event.preventDefault();

        await fetch('/api/torneios/${params.id}', {method: "PUT", 
            body: JSON.stringify({ nome, descricao })
        });

        router.push("/torneios");
    }

    async function deletar() {
        await fetch('/api/torneios/${params.id}', {method: "DELETE"});

        router.push("/torneios");
    }

    return(
        <form onSubmit={salvar}>
            <h2>Editar Torneio</h2>

            <input value={nome} onChange={event => setNome(event.target.value)} />

            <textarea value={descricao} onChange={event => setDescricao(event.target.value)} />

            <button type="submit">Salvar</button>
            <button type="button" onClick={deletar}>Deletar</button>
        </form>
    );
}