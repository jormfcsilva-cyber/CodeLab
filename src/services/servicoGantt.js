import {
    fasesProjeto
} from "../data/planeamentoGantt";

import {
    exportarFicheiro
} from "./servicoPAP";


const MS_DIA = 24 * 60 * 60 * 1000;


// Converter uma data para um instante UTC

function converterData(data) {

    if (
        typeof data !== "string" ||
        !/^\d{4}-\d{2}-\d{2}$/.test(data)
    ) {
        return NaN;
    }

    const instante = Date.parse(
        data + "T00:00:00Z"
    );

    if (!Number.isFinite(instante)) {
        return NaN;
    }

    if (
        new Date(instante)
            .toISOString()
            .slice(0, 10) !== data
    ) {
        return NaN;
    }

    return instante;
}


// Obter a data atual no fuso horário local

export function obterDataAtual() {

    const agora = new Date();

    const ano = agora.getFullYear();

    const mes = String(
        agora.getMonth() + 1
    ).padStart(2, "0");

    const dia = String(
        agora.getDate()
    ).padStart(2, "0");

    return `${ano}-${mes}-${dia}`;
}


// Calcular diferença entre datas

export function diferencaDias(inicio, fim) {

    const dataInicio = converterData(inicio);
    const dataFim = converterData(fim);

    if (
        !Number.isFinite(dataInicio) ||
        !Number.isFinite(dataFim)
    ) {
        return NaN;
    }

    return Math.round(
        (dataFim - dataInicio) / MS_DIA
    );
}


// Calcular duração inclusiva da tarefa

export function calcularDuracao(inicio, fim) {

    const diferenca = diferencaDias(inicio, fim);

    if (
        !Number.isFinite(diferenca) ||
        diferenca < 0
    ) {
        return 0;
    }

    return diferenca + 1;
}


// Adicionar dias a uma data

export function adicionarDias(data, dias) {

    const instante = converterData(data);

    if (
        !Number.isFinite(instante) ||
        !Number.isInteger(dias)
    ) {
        return "";
    }

    return new Date(
        instante + dias * MS_DIA
    ).toISOString().slice(0, 10);
}


// Validar tarefa

export function validarTarefa(tarefa) {

    const erros = [];

    const nome = String(
        tarefa.nome ?? ""
    ).trim();

    const fase = tarefa.fase;

    const inicio = tarefa.inicio;

    const fim = tarefa.fim;

    const progressoTexto = String(
        tarefa.progresso ?? ""
    ).trim();

    const progresso = Number(progressoTexto);

    const observacoes = String(
        tarefa.observacoes ?? ""
    ).trim();


    if (!nome) {
        erros.push("O nome da tarefa é obrigatório.");
    }

    if (nome.length > 150) {
        erros.push(
            "O nome não pode exceder 150 caracteres."
        );
    }

    if (!fasesProjeto.includes(fase)) {
        erros.push("Seleciona uma fase válida.");
    }

    if (!Number.isFinite(converterData(inicio))) {
        erros.push("A data de início é inválida.");
    }

    if (!Number.isFinite(converterData(fim))) {
        erros.push("A data de conclusão é inválida.");
    }

    if (
        Number.isFinite(converterData(inicio)) &&
        Number.isFinite(converterData(fim)) &&
        fim < inicio
    ) {
        erros.push(
            "A data de conclusão não pode ser anterior à data de início."
        );
    }

    if (
        progressoTexto === "" ||
        !Number.isInteger(progresso) ||
        progresso < 0 ||
        progresso > 100
    ) {
        erros.push(
            "O progresso deve ser um inteiro entre 0 e 100."
        );
    }

    return {
        valido: erros.length === 0,
        erros,
        dados: {
            nome,
            fase,
            inicio,
            fim,
            progresso,
            observacoes
        }
    };
}


// Determinar o estado da tarefa

export function obterEstado(
    tarefa,
    hoje = obterDataAtual()
) {

    if (tarefa.progresso === 100) {
        return "Concluída";
    }

    if (tarefa.fim < hoje) {
        return "Atrasada";
    }

    if (tarefa.progresso > 0) {
        return "Em execução";
    }

    if (tarefa.inicio > hoje) {
        return "Planeada";
    }

    return "Pendente";
}


// Obter variante Bootstrap para o estado

export function obterVarianteEstado(estado) {

    const variantes = {
        "Concluída": "success",
        "Atrasada": "danger",
        "Em execução": "primary",
        "Planeada": "secondary",
        "Pendente": "warning"
    };

    return variantes[estado] ?? "secondary";
}


// Calcular estatísticas do planeamento

export function calcularEstatisticas(tarefas) {

    const total = tarefas.length;

    const concluidas = tarefas.filter(
        tarefa => obterEstado(tarefa) === "Concluída"
    ).length;

    const atrasadas = tarefas.filter(
        tarefa => obterEstado(tarefa) === "Atrasada"
    ).length;

    const emExecucao = tarefas.filter(
        tarefa => obterEstado(tarefa) === "Em execução"
    ).length;

    const pendentes = tarefas.filter(
        tarefa => obterEstado(tarefa) === "Pendente"
    ).length;

    const planeadas = tarefas.filter(
        tarefa => obterEstado(tarefa) === "Planeada"
    ).length;

    const somaProgresso = tarefas.reduce(
        (soma, tarefa) => soma + tarefa.progresso,
        0
    );

    const progresso = total > 0
        ? Math.round(somaProgresso / total)
        : 0;

    return {
        total,
        concluidas,
        atrasadas,
        emExecucao,
        pendentes,
        planeadas,
        progresso
    };
}


// Determinar intervalo temporal do projeto

export function obterPeriodoProjeto(tarefas) {

    if (tarefas.length === 0) {
        return null;
    }

    const inicios = tarefas.map(
        tarefa => tarefa.inicio
    ).sort();

    const fins = tarefas.map(
        tarefa => tarefa.fim
    ).sort();

    const inicio = inicios[0];

    const fim = fins[fins.length - 1];

    return {
        inicio,
        fim,
        duracao: calcularDuracao(inicio, fim)
    };
}


// Calcular posição da barra no diagrama

export function calcularBarraGantt(tarefa, periodo) {

    if (!periodo || periodo.duracao <= 0) {

        return {
            esquerda: 0,
            largura: 0
        };
    }

    const deslocamento = diferencaDias(
        periodo.inicio,
        tarefa.inicio
    );

    const duracao = calcularDuracao(
        tarefa.inicio,
        tarefa.fim
    );

    return {
        esquerda:
            deslocamento / periodo.duracao * 100,

        largura:
            duracao / periodo.duracao * 100
    };
}


// Formatar data para apresentação

export function formatarData(data) {

    const instante = converterData(data);

    if (!Number.isFinite(instante)) {
        return "—";
    }

    return new Intl.DateTimeFormat("pt-PT", {
        timeZone: "UTC"
    }).format(new Date(instante));
}


// Validar planeamento importado

export function normalizarPlaneamento(dados) {

    if (
        !dados ||
        typeof dados !== "object" ||
        typeof dados.nomeProjeto !== "string" ||
        !Array.isArray(dados.tarefas)
    ) {
        throw new Error(
            "Formato de planeamento inválido."
        );
    }

    if (dados.tarefas.length > 500) {
        throw new Error(
            "O planeamento não pode exceder 500 tarefas."
        );
    }

    const ids = new Set();

    const tarefas = dados.tarefas.map(
        (tarefa, indice) => {

            if (
                !tarefa ||
                typeof tarefa !== "object"
            ) {
                throw new Error(
                    `Tarefa ${indice + 1} inválida.`
                );
            }

            const resultado = validarTarefa(tarefa);

            if (!resultado.valido) {

                throw new Error(
                    `Tarefa ${indice + 1}: ` +
                    resultado.erros.join(" ")
                );
            }

            if (
                typeof tarefa.id !== "string" ||
                !tarefa.id.trim() ||
                ids.has(tarefa.id)
            ) {
                throw new Error(
                    "Identificador de tarefa inválido ou duplicado."
                );
            }

            ids.add(tarefa.id);

            return {
                id: tarefa.id,
                ...resultado.dados
            };
        }
    );

    return {
        nomeProjeto: dados.nomeProjeto.trim(),
        tarefas
    };
}


// Preparar valor para exportação CSV

function escaparCSV(valor) {

    let texto = String(valor ?? "");

    // Prevenir interpretação de texto como fórmula
    // em aplicações de folha de cálculo

    if (/^[\s]*[=+\-@]|^[\t\r\n]/.test(texto)) {
        texto = "'" + texto;
    }

    return '"' +
        texto.replace(/"/g, '""') +
        '"';
}


// Exportar planeamento em CSV

export function exportarPlaneamentoCSV(planeamento) {

    const cabecalho = [
        "Tarefa",
        "Fase",
        "Início",
        "Conclusão",
        "Duração (dias)",
        "Progresso (%)",
        "Estado",
        "Observações"
    ];

    const linhas = planeamento.tarefas.map(
        tarefa => [
            tarefa.nome,
            tarefa.fase,
            tarefa.inicio,
            tarefa.fim,
            calcularDuracao(
                tarefa.inicio,
                tarefa.fim
            ),
            tarefa.progresso,
            obterEstado(tarefa),
            tarefa.observacoes
        ]
    );

    const conteudo = [
        cabecalho,
        ...linhas
    ].map(
        linha => linha.map(escaparCSV).join(";")
    ).join("\r\n");

    const nome = planeamento.nomeProjeto
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-zA-Z0-9_-]+/g, "-")
        .replace(/^-+|-+$/g, "")
        .slice(0, 80);

    exportarFicheiro(
        `Planeamento-${nome || "PAP"}.csv`,
        "\uFEFF" + conteudo,
        "text/csv;charset=utf-8"
    );
}
// Gerar a escala mensal do diagrama de Gantt

export function obterEscalaMensal(periodo) {

    if (!periodo || periodo.duracao <= 0) {
        return [];
    }

    const meses = [];

    const data = new Date(
        periodo.inicio + "T00:00:00Z"
    );

    data.setUTCDate(1);

    const formatador = new Intl.DateTimeFormat(
        "pt-PT",
        {
            month: "short",
            year: "numeric",
            timeZone: "UTC"
        }
    );

    while (
        data.toISOString().slice(0, 10)
        <= periodo.fim
    ) {

        const inicioMes =
            data.toISOString().slice(0, 10);

        const proximoMes = new Date(data);

        proximoMes.setUTCMonth(
            proximoMes.getUTCMonth() + 1
        );

        const fimMes = adicionarDias(
            proximoMes.toISOString().slice(0, 10),
            -1
        );

        const inicio =
            inicioMes < periodo.inicio
                ? periodo.inicio
                : inicioMes;

        const fim =
            fimMes > periodo.fim
                ? periodo.fim
                : fimMes;

        meses.push({
            id: inicioMes,

            nome: formatador.format(data),

            inicio,
            fim,

            esquerda:
                diferencaDias(
                    periodo.inicio,
                    inicio
                ) / periodo.duracao * 100,

            largura:
                calcularDuracao(
                    inicio,
                    fim
                ) / periodo.duracao * 100
        });

        data.setUTCMonth(
            data.getUTCMonth() + 1
        );
    }

    return meses;
}