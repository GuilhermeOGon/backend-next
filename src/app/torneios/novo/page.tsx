"use client"

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function NovoTorneio(){
    const router = useRouter();

    const [nome, setNome] = useState("");
    const [descricao, setDescricao] = useState("");

    async function salvar(event: any) {
        event.preventDefault();

        await fetch("/api/torneios", {method: "POST", body: JSON.stringify({ nome,descricao })
    });

    router.push("/torneios");
    }

    return (
        <form onSubmit={salvar}>
            <h2>Novo Torneio</h2>
            <input 
            placeholder="Nome" 
            value={nome} 
            onChange={event => setNome(event.target.value)} />

            <textarea 
            placeholder="Descrição"
            value={descricao}
            onChange={event => setDescricao(event.target.value)} />

            <button type="submit">Salvar</button>
        </form>
    );
}