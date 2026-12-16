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

// Checklist do relatório: conserva a chave da primeira implementação.
export const tarefasRelatorio = ["Capa", "Índices", "Agradecimentos", "Resumo e abstract", "Introdução e objetivos", "Caracterização do projeto", "Tecnologias utilizadas", "Cronograma e Gantt", "Diagramas e modelação", "Logótipo e protótipo", "Base de dados", "Arquitetura", "Documentação da implementação", "Testes e resultados", "Apreciação crítica e conclusão", "Referências bibliográficas", "Manuais e anexos", "Autoavaliação"];
export const CHAVE_RELATORIO = "codelab-pap-relatorio-checklist-v1";
export function validarRelatorio(dados) {
    if (!dados || typeof dados !== "object" || Array.isArray(dados)) throw new Error("Checklist inválida.");
    const limpo = {};
    for (const [k,v] of Object.entries(dados)) {
        if (!/^(0|[1-9][0-9]*)$/.test(k) || Number(k) >= tarefasRelatorio.length || !["feito","pendente","na"].includes(v)) throw new Error("Estado inválido na checklist.");
        limpo[k] = v;
    }
    return limpo;
}
export function lerRelatorio() {
    const bruto = localStorage.getItem(CHAVE_RELATORIO);
    return bruto === null ? {} : validarRelatorio(JSON.parse(bruto));
}
export function guardarRelatorio(dados) {
    localStorage.setItem(CHAVE_RELATORIO, JSON.stringify(validarRelatorio(dados)));
}
