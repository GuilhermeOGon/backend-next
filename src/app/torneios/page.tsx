import Link from "next/link";

async function buscarTorneios() {
    const resposta = await fetch("http://localhost:3000/api/torneios", { cache: "no-store" });

    return resposta.json();
}

export default async function Page(){
    const torneios = await buscarTorneios();

    return(
        <div>
            <h1>Lista de Torneios</h1>

            {torneios.map((t: any) => (
                <div key={t.id} className="border-2 m-10">
                    <h3>{t.nome}</h3>
                    <p>{t.descricao}</p>

                    <Link href={'/torneios/editar/${t.id}'}>Editar</Link>
                </div>
            ))}
        </div>
    );
}