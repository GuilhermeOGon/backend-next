import { NextResponse } from "next/server";
import { torneios } from "../../../../lib/db"; 


export async function GET(request: Request, { params }: { params: {id: string } }){
    const id = Number(params.id);
    
    const torneio = torneios.find(t => t.id === Number(params.id));
    
    // if(!torneio){
    //     return NextResponse.json( { error: "Não encontrado" }, { status: 404 } );
    // }
    
    return NextResponse.json(torneio);
}


export async function PUT(request: Request, { params }: { params: {id: string } }){
    const id = Number(params.id);
    const body = await request.json();
    
    const torneio = torneios.find(t => t.id === Number(params.id));
    
    if(!torneio){
        return NextResponse.json( { error: "Não encontrado" }, { status: 404 } );
    }
    
    torneio.nome = body.nome;
    torneio.descricao = body.descricao;
    
    return NextResponse.json(torneio);
}


export async function DELETE(request: Request, { params }: { params: {id: string } }){
    const id = Number(params.id);

    const index = torneios.findIndex(t => t.id === Number(params.id));

    // if(index === -1){
    //     return NextResponse.json( { error: "Não encontrado" }, { status: 404 } );
    // }

    torneios.splice(index, 1);

    return NextResponse.json({ ok: true });
}