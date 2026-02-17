import { NextResponse } from "next/server";
import { torneios, criarTorneio } from "../../../lib/db";

export async function GET() {
    return NextResponse.json(torneios);
}

export async function POST(request: Request){
    const body = await request.json();

    /*
    método sem formulários.

    const { nome, descricao } = body;

    if(!nome){
        return NextResponse.json(
            { error: "Nome é obrigatório" },
            { status: 400 }
        );
    }*/

    const novo = criarTorneio(body.nome, body.descricao);

    return NextResponse.json(novo, { status:201 });
}