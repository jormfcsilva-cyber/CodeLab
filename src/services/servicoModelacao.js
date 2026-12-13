import {
    CHAVE_MODELACAO,
    modeloVazio,
    exemploModelacao
} from "../data/analiseModelacao";

// Criar uma cópia independente de um modelo
export function copiarModelo(modelo) {
    return structuredClone(modelo);
}

// Criar um projeto vazio
export function criarModelo() {
    return copiarModelo(modeloVazio);
}

// Carregar o exemplo CodeLab Shop
export function carregarExemplo() {
    return copiarModelo(exemploModelacao);
}

// Recuperar o modelo guardado
export function carregarModelo() {
    try {
        const dados = localStorage.getItem(CHAVE_MODELACAO);

        if (!dados) {
            return criarModelo();
        }

        const modelo = JSON.parse(dados);

        if (!modeloValido(modelo)) {
            return criarModelo();
        }

        return {
            ...criarModelo(),
            ...modelo
        };

    } catch (erro) {
        console.error("Erro ao carregar o modelo:", erro);
        return criarModelo();
    }
}

// Guardar o modelo
export function guardarModelo(modelo) {
    try {
        localStorage.setItem(
            CHAVE_MODELACAO,
            JSON.stringify(modelo)
        );

        return {
            sucesso: true,
            mensagem: "Projeto guardado com sucesso."
        };

    } catch (erro) {
        return {
            sucesso: false,
            mensagem: "Não foi possível guardar o projeto."
        };
    }
}

// Validar a estrutura geral
export function modeloValido(modelo) {
    if (!modelo || typeof modelo !== "object") {
        return false;
    }

    if (
        typeof modelo.projeto !== "string" ||
        typeof modelo.descricao !== "string"
    ) {
        return false;
    }

    const colecoes = [
        "requisitos",
        "atores",
        "casosUtilizacao",
        "entidades",
        "relacionamentos",
        "diagramas",
        "interfaces"
    ];

    return colecoes.every(
        campo => Array.isArray(modelo[campo])
    );
}

// Gerar um identificador
export function gerarId(lista, prefixo) {
    const numeros = lista
        .map(item => item.id)
        .filter(id => id.startsWith(prefixo))
        .map(id => Number(id.slice(prefixo.length)))
        .filter(Number.isSafeInteger);

    const numero = Math.max(0, ...numeros) + 1;

    return prefixo + String(numero).padStart(2, "0");
}

// Criar ou atualizar um elemento
export function guardarElemento(
    lista,
    elemento,
    prefixo
) {
    if (elemento.id) {
        return lista.map(item =>
            item.id === elemento.id
                ? { ...elemento }
                : item
        );
    }

    return [
        ...lista,
        {
            ...elemento,
            id: gerarId(lista, prefixo)
        }
    ];
}

// Eliminar um elemento
export function eliminarElemento(lista, id) {
    return lista.filter(item => item.id !== id);
}

// Eliminar requisito e respetivas associações
export function eliminarRequisito(modelo, id) {
    return {
        ...modelo,

        requisitos: eliminarElemento(
            modelo.requisitos,
            id
        ),

        casosUtilizacao: modelo.casosUtilizacao.map(caso => ({
            ...caso,
            requisitos: caso.requisitos.filter(
                requisito => requisito !== id
            )
        }))
    };
}

// Eliminar ator e respetivas associações
export function eliminarAtor(modelo, id) {
    return {
        ...modelo,

        atores: eliminarElemento(
            modelo.atores,
            id
        ),

        casosUtilizacao: modelo.casosUtilizacao.map(caso => ({
            ...caso,
            atores: caso.atores.filter(
                ator => ator !== id
            )
        }))
    };
}

// Validar requisito
export function validarRequisito(requisito) {
    const erros = [];

    if (!requisito.descricao.trim()) {
        erros.push("A descrição é obrigatória.");
    }

    if (
        !["Funcional", "Não funcional"]
            .includes(requisito.tipo)
    ) {
        erros.push("Tipo de requisito inválido.");
    }

    return erros;
}

// Validar ator
export function validarAtor(ator) {
    const erros = [];

    if (!ator.nome.trim()) {
        erros.push("O nome do ator é obrigatório.");
    }

    if (!ator.descricao.trim()) {
        erros.push("A descrição do ator é obrigatória.");
    }

    return erros;
}

// Validar caso de utilização
export function validarCasoUtilizacao(caso) {
    const erros = [];

    if (!caso.nome.trim()) {
        erros.push("O nome é obrigatório.");
    }

    if (caso.atores.length === 0) {
        erros.push("Seleciona pelo menos um ator.");
    }

    if (caso.requisitos.length === 0) {
        erros.push("Seleciona pelo menos um requisito.");
    }

    if (!caso.fluxo.trim()) {
        erros.push("Descreve o fluxo principal.");
    }

    return erros;
}

// Calcular indicadores
export function calcularIndicadores(modelo) {
    const requisitos = modelo.requisitos;

    const funcionais = requisitos.filter(
        item => item.tipo === "Funcional"
    ).length;

    const naoFuncionais = requisitos.filter(
        item => item.tipo === "Não funcional"
    ).length;

    const validados = requisitos.filter(
        item => [
            "Validado",
            "Implementado",
            "Testado"
        ].includes(item.estado)
    ).length;

    const requisitosAssociados = new Set(
        modelo.casosUtilizacao.flatMap(
            caso => caso.requisitos
        )
    );

    const funcionaisAssociados = requisitos.filter(
        item =>
            item.tipo === "Funcional" &&
            requisitosAssociados.has(item.id)
    ).length;

    return {
        requisitos: requisitos.length,
        funcionais,
        naoFuncionais,
        validados,

        percentagemValidacao: requisitos.length
            ? Math.round(
                validados / requisitos.length * 100
            )
            : 0,

        coberturaFuncional: funcionais
            ? Math.round(
                funcionaisAssociados / funcionais * 100
            )
            : 0,

        atores: modelo.atores.length,

        casosUtilizacao:
            modelo.casosUtilizacao.length,

        entidades: modelo.entidades.length,

        relacionamentos:
            modelo.relacionamentos.length,

        interfaces: modelo.interfaces.length
    };
}