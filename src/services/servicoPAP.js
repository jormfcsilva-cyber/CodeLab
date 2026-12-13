const PREFIXO = "codelab.pap.";

const CHAVES = [
    "anteprojeto",
    "planeamento",
    "modelacao",
    "desenvolvimento"
];

// Construir chave de armazenamento

function obterChave(chave) {
    if (!CHAVES.includes(chave)) {
        throw new Error("Chave de armazenamento inválida.");
    }

    return PREFIXO + chave;
}

// Guardar dados

export function guardarDadosPAP(chave, dados) {
    try {
        const registo = {
            versao: 1,
            atualizadoEm: new Date().toISOString(),
            dados
        };

        localStorage.setItem(
            obterChave(chave),
            JSON.stringify(registo)
        );

        return {
            sucesso: true,
            mensagem: "Dados guardados com sucesso."
        };

    } catch (erro) {
        return {
            sucesso: false,
            mensagem: "Não foi possível guardar os dados."
        };
    }
}

// Carregar dados

export function carregarDadosPAP(chave, valorInicial = null) {
    try {
        const conteudo = localStorage.getItem(
            obterChave(chave)
        );

        if (!conteudo) {
            return valorInicial;
        }

        const registo = JSON.parse(conteudo);

        if (registo.versao !== 1) {
            return valorInicial;
        }

        return registo.dados ?? valorInicial;

    } catch {
        return valorInicial;
    }
}

// Eliminar dados

export function eliminarDadosPAP(chave) {
    try {
        localStorage.removeItem(obterChave(chave));

        return {
            sucesso: true,
            mensagem: "Dados eliminados."
        };

    } catch {
        return {
            sucesso: false,
            mensagem: "Não foi possível eliminar os dados."
        };
    }
}

// Exportar ficheiro

export function exportarFicheiro(
    nome,
    conteudo,
    tipo = "text/plain;charset=utf-8"
) {
    const blob = new Blob([conteudo], {
        type: tipo
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = nome;

    document.body.appendChild(link);

    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// Exportar dados em JSON

export function exportarJSON(nome, dados) {
    const conteudo = JSON.stringify(dados, null, 4);

    exportarFicheiro(
        nome,
        conteudo,
        "application/json;charset=utf-8"
    );
}

// Importar ficheiro JSON

export async function importarJSON(ficheiro) {
    if (!ficheiro) {
        throw new Error("Nenhum ficheiro selecionado.");
    }

    if (ficheiro.size > 2 * 1024 * 1024) {
        throw new Error("O ficheiro excede 2 MB.");
    }

    const conteudo = await ficheiro.text();

    return JSON.parse(conteudo);
}