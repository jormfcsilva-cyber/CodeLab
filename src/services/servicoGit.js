import {

    CHAVE_GIT,
    criarRepositorioVazio

} from "../data/desenvolvimentoGitHub";


function sucesso(modelo, mensagem) {

    return {
        sucesso: true,
        modelo,
        mensagem
    };

}


function erro(modelo, mensagem) {

    return {
        sucesso: false,
        modelo,
        mensagem
    };

}


function registarComando(modelo, comando, mensagem) {

    return {

        ...modelo,

        historico: [

            ...modelo.historico,

            {
                id: crypto.randomUUID(),
                comando,
                mensagem,
                data: new Date().toISOString()
            }

        ]

    };

}


// Inicializar o repositório

export function inicializarRepositorio(modelo) {

    if (modelo.inicializado) {

        return erro(
            modelo,
            "O repositório já está inicializado."
        );

    }

    const mensagem =
        "Repositório Git inicializado.";

    const atualizado = {

        ...modelo,

        inicializado: true

    };

    return sucesso(

        registarComando(
            atualizado,
            "git init",
            mensagem
        ),

        mensagem

    );

}


// Obter o commit atual de um ramo

export function obterCommitAtual(
    modelo,
    branch = modelo.branchAtual
) {

    const id = modelo.branches[branch];

    return modelo.commits.find(
        commit => commit.id === id
    ) || null;

}


// Obter os ficheiros do último commit

export function obterSnapshot(modelo) {

    return obterCommitAtual(modelo)?.ficheiros || {};

}


// Suporte pedagógico a regras simples do .gitignore da raiz.
export function ficheiroIgnorado(modelo, nome) {
    const snapshot = obterSnapshot(modelo);
    if (Object.hasOwn(snapshot, nome) || Object.hasOwn(modelo.staging, nome)) return false;
    if (!Object.hasOwn(modelo.ficheiros, nome)) return false;
    const caminho = nome.replaceAll("\\", "/");
    const partes = caminho.split("/");
    const regras = (modelo.ficheiros[".gitignore"] || "").split(/\r?\n/);
    return regras.some(linha => {
        const regra = linha.trim();
        if (!regra || regra.startsWith("#") || regra.startsWith("!")) return false;
        if (regra.endsWith("/") && !regra.slice(0, -1).includes("/")) {
            return partes.slice(0, -1).includes(regra.slice(0, -1));
        }
        if (regra.startsWith("*.") && !/[?*\/]/.test(regra.slice(1))) {
            return partes.some(parte => parte.endsWith(regra.slice(1)));
        }
        if (/[?*\[\]\\]/.test(regra)) return false;
        if (regra.includes("/")) {
            const alvo = regra.replace(/^\//, "");
            return caminho === alvo || caminho.startsWith(alvo + "/");
        }
        return partes.includes(regra);
    });
}

// Conservar ficheiros ignorados nas operações que trocam o snapshot.
// Se o destino passar a versionar o mesmo caminho, bloquear a operação.
function preservarIgnorados(modelo, destino) {
    const ignorados = Object.entries(modelo.ficheiros).filter(([nome]) => ficheiroIgnorado(modelo, nome));
    if (ignorados.some(([nome]) => Object.hasOwn(destino, nome))) return null;
    return {...Object.fromEntries(ignorados), ...destino};
}

// Consultar o estado dos ficheiros

export function obterEstadoFicheiros(modelo) {

    const snapshot = obterSnapshot(modelo);

    const nomes = new Set([

        ...Object.keys(snapshot),

        ...Object.keys(modelo.ficheiros),

        ...Object.keys(modelo.staging)

    ]);

    return [...nomes].sort().map(nome => {

        const anterior = snapshot[nome];

        const preparado = Object.hasOwn(
            modelo.staging,
            nome
        );

        const indice = preparado
            ? modelo.staging[nome] ?? undefined
            : anterior;

        const atual = modelo.ficheiros[nome];

        let estadoStaging = "Sem alterações";

        let estadoLocal = "Sem alterações";

        if (preparado && indice !== anterior) {

            estadoStaging =
                indice === undefined
                    ? "Eliminado"
                    : anterior === undefined
                        ? "Novo"
                        : "Modificado";

        }

        if (atual !== indice) {

            estadoLocal =
                atual === undefined
                    ? "Eliminado"
                    : indice === undefined
                        ? "Novo"
                        : "Modificado";

        }

        if (ficheiroIgnorado(modelo, nome)) estadoLocal = "Ignorado";

        return {

            nome,

            estadoLocal,

            estadoStaging,

            preparado

        };

    });

}


// Criar ou modificar um ficheiro

export function guardarFicheiro(
    modelo,
    nome,
    conteudo
) {

    nome = nome.trim();

    if (!nome) {

        return erro(
            modelo,
            "Indica o nome do ficheiro."
        );

    }

    return sucesso(

        {

            ...modelo,

            ficheiros: {

                ...modelo.ficheiros,

                [nome]: conteudo

            }

        },

        `Ficheiro ${nome} guardado.`

    );

}


// Eliminar um ficheiro

export function eliminarFicheiro(modelo, nome) {

    if (!Object.hasOwn(modelo.ficheiros, nome)) {

        return erro(
            modelo,
            "O ficheiro não existe."
        );

    }

    const ficheiros = { ...modelo.ficheiros };

    delete ficheiros[nome];

    return sucesso(

        {
            ...modelo,
            ficheiros
        },

        `Ficheiro ${nome} eliminado.`

    );

}


// Preparar um ficheiro: git add

export function adicionarStaging(modelo, nome) {

    if (!modelo.inicializado) {

        return erro(
            modelo,
            "Inicializa primeiro o repositório."
        );

    }

    const snapshot = obterSnapshot(modelo);

    const existe = Object.hasOwn(
        modelo.ficheiros,
        nome
    );

    const existia = Object.hasOwn(snapshot, nome);

    const estavaPreparado = Object.hasOwn(
        modelo.staging,
        nome
    );

    if (!existe && !existia && !estavaPreparado) {

        return erro(
            modelo,
            "O ficheiro não existe."
        );

    }

    if (ficheiroIgnorado(modelo, nome)) {
        return erro(modelo, `Ficheiro ${nome} ignorado pelo .gitignore.`);
    }

    const staging = { ...modelo.staging };

    const atual = modelo.ficheiros[nome];

    if (atual === snapshot[nome]) {

        delete staging[nome];

    } else {

        staging[nome] = existe ? atual : null;

    }

    const mensagem =
        `Alterações de ${nome} preparadas.`;

    return sucesso(

        registarComando(

            {
                ...modelo,
                staging
            },

            `git add ${nome}`,

            mensagem

        ),

        mensagem

    );

}


// Preparar todos os ficheiros: git add .

export function adicionarTodos(modelo) {

    if (!modelo.inicializado) {

        return erro(
            modelo,
            "Inicializa primeiro o repositório."
        );

    }

    const snapshot = obterSnapshot(modelo);

    const nomes = new Set([

        ...Object.keys(snapshot),

        ...Object.keys(modelo.ficheiros)

    ]);

    const staging = {};

    nomes.forEach(nome => {

        if (ficheiroIgnorado(modelo, nome)) return;

        const atual = modelo.ficheiros[nome];

        if (atual !== snapshot[nome]) {

            staging[nome] = atual ?? null;

        }

    });

    const quantidade = Object.keys(staging).length;

    const mensagem =
        `${quantidade} ficheiro(s) preparado(s).`;

    return sucesso(

        registarComando(

            {
                ...modelo,
                staging
            },

            "git add .",

            mensagem

        ),

        mensagem

    );

}


// Retirar um ficheiro da Staging Area

export function retirarStaging(modelo, nome) {

    const staging = { ...modelo.staging };

    delete staging[nome];

    const mensagem =
        `${nome} retirado da Staging Area.`;

    return sucesso(

        registarComando(

            {
                ...modelo,
                staging
            },

            `git restore --staged ${nome}`,

            mensagem

        ),

        mensagem

    );

}


// Criar um commit

export function criarCommit(modelo, mensagem) {

    if (!modelo.inicializado) {

        return erro(
            modelo,
            "Inicializa primeiro o repositório."
        );

    }

    mensagem = mensagem.trim();

    if (!mensagem) {

        return erro(
            modelo,
            "Introduz uma mensagem para o commit."
        );

    }

    if (!Object.keys(modelo.staging).length) {

        return erro(
            modelo,
            "Não existem alterações preparadas."
        );

    }

    const ficheiros = {

        ...obterSnapshot(modelo)

    };

    Object.entries(modelo.staging).forEach(
        ([nome, conteudo]) => {

            if (conteudo === null) {

                delete ficheiros[nome];

            } else {

                ficheiros[nome] = conteudo;

            }

        }
    );

    const anterior = obterCommitAtual(modelo);

    const commit = {

        id: crypto.randomUUID()
            .replaceAll("-", "")
            .slice(0, 7),

        mensagem,

        data: new Date().toISOString(),

        branch: modelo.branchAtual,

        pais: anterior ? [anterior.id] : [],

        ficheiros,

        alteracoes: Object.keys(modelo.staging)

    };

    const atualizado = {

        ...modelo,

        commits: [
            ...modelo.commits,
            commit
        ],

        branches: {

            ...modelo.branches,

            [modelo.branchAtual]: commit.id

        },

        staging: {}

    };

    const resposta =
        `Commit ${commit.id} criado com sucesso.`;

    return sucesso(

        registarComando(

            atualizado,

            `git commit -m "${mensagem}"`,

            resposta

        ),

        resposta

    );

}


// Guardar o repositório no navegador

export function guardarRepositorio(modelo) {

    try {

        localStorage.setItem(

            CHAVE_GIT,

            JSON.stringify(modelo)

        );

        return true;

    } catch (erro) {

        console.error(erro);

        return false;

    }

}


// Recuperar o repositório guardado

export function carregarRepositorio() {

    try {

        const dados = localStorage.getItem(
            CHAVE_GIT
        );

        if (dados) {

            const modelo = JSON.parse(dados);

            if (

                modelo &&
                typeof modelo.projeto === "string" &&
                modelo.ficheiros &&
                modelo.staging &&
                modelo.branches &&
                Array.isArray(modelo.commits) &&
                Array.isArray(modelo.historico)

            ) {

                return modelo;

            }

        }

    } catch (erro) {

        console.error(erro);

    }

    return criarRepositorioVazio();

}

// ==========================================
// BRANCHES E MERGE
// ==========================================


// Verificar se existem alterações pendentes

export function existemAlteracoesPendentes(modelo) {

    return obterEstadoFicheiros(modelo).some(
        item =>
            (item.estadoLocal !== "Sem alterações" && item.estadoLocal !== "Ignorado") ||
            item.estadoStaging !== "Sem alterações"
    );

}


// Verificar se um commit é antecessor de outro

export function eAntecessor(modelo, antecessor, descendente) {

    if (antecessor === null) {
        return true;
    }

    const visitados = new Set();

    const pendentes = [descendente];

    while (pendentes.length) {

        const id = pendentes.pop();

        if (!id || visitados.has(id)) {
            continue;
        }

        if (id === antecessor) {
            return true;
        }

        visitados.add(id);

        const commit = modelo.commits.find(
            item => item.id === id
        );

        if (commit) {

            pendentes.push(...commit.pais);

        }

    }

    return false;

}


// Criar um novo ramo

export function criarBranch(modelo, nome) {

    nome = nome.trim();

    if (!modelo.inicializado) {

        return erro(
            modelo,
            "Inicializa primeiro o repositório."
        );

    }

    if (!obterCommitAtual(modelo)) {

        return erro(
            modelo,
            "Cria primeiro um commit."
        );

    }

    if (
        !/^[a-zA-Z0-9][a-zA-Z0-9_-]*$/.test(nome)
    ) {

        return erro(
            modelo,
            "Utiliza letras, números, hífen ou underscore."
        );

    }

    if (Object.hasOwn(modelo.branches, nome)) {

        return erro(
            modelo,
            "Já existe um ramo com esse nome."
        );

    }

    const atualizado = {

        ...modelo,

        branches: {

            ...modelo.branches,

            [nome]: modelo.branches[modelo.branchAtual]

        }

    };

    const mensagem =
        `Ramo ${nome} criado com sucesso.`;

    return sucesso(

        registarComando(
            atualizado,
            `git branch ${nome}`,
            mensagem
        ),

        mensagem

    );

}


// Mudar de ramo

export function mudarBranch(modelo, nome) {

    if (!Object.hasOwn(modelo.branches, nome)) {

        return erro(
            modelo,
            "O ramo indicado não existe."
        );

    }

    if (nome === modelo.branchAtual) {

        return erro(
            modelo,
            "Já estás neste ramo."
        );

    }

    if (existemAlteracoesPendentes(modelo)) {

        return erro(
            modelo,
            "Existem alterações pendentes. " +
            "Efetua primeiro um commit."
        );

    }

    const commit = obterCommitAtual(modelo, nome);

    const ficheirosLocais = preservarIgnorados(modelo, commit?.ficheiros || {});
    if (!ficheirosLocais) return erro(modelo, "Operação interrompida: o destino substituiria um ficheiro ignorado.");
    const atualizado = {

        ...modelo,

        branchAtual: nome,

        ficheiros: ficheirosLocais,

        staging: {}

    };

    const mensagem =
        `Mudaste para o ramo ${nome}.`;

    return sucesso(

        registarComando(
            atualizado,
            `git switch ${nome}`,
            mensagem
        ),

        mensagem

    );

}


// Criar e mudar para um novo ramo

export function criarEMudarBranch(modelo, nome) {

    if (existemAlteracoesPendentes(modelo)) {

        return erro(
            modelo,
            "Efetua primeiro um commit das alterações."
        );

    }

    const resultado = criarBranch(modelo, nome);

    if (!resultado.sucesso) {

        return resultado;

    }

    const atualizado = {

        ...resultado.modelo,

        branchAtual: nome.trim(),

        historico: modelo.historico

    };

    const mensagem =
        `Ramo ${nome.trim()} criado e selecionado.`;

    return sucesso(

        registarComando(
            atualizado,
            `git switch -c ${nome.trim()}`,
            mensagem
        ),

        mensagem

    );

}


// Integrar um ramo

export function integrarBranch(modelo, nome) {

    if (!Object.hasOwn(modelo.branches, nome)) {

        return erro(
            modelo,
            "O ramo indicado não existe."
        );

    }

    if (nome === modelo.branchAtual) {

        return erro(
            modelo,
            "Seleciona um ramo diferente do atual."
        );

    }

    if (existemAlteracoesPendentes(modelo)) {

        return erro(
            modelo,
            "Existem alterações pendentes. " +
            "Efetua primeiro um commit."
        );

    }

    const atual = modelo.branches[modelo.branchAtual];

    const origem = modelo.branches[nome];

    // O ramo já está integrado

    if (eAntecessor(modelo, origem, atual)) {

        return sucesso(

            registarComando(
                modelo,
                `git merge ${nome}`,
                "Already up to date."
            ),

            "O ramo já está integrado."

        );

    }

    // Merge Fast-forward

    if (eAntecessor(modelo, atual, origem)) {

        const commit = obterCommitAtual(modelo, nome);

        const ficheirosLocais = preservarIgnorados(modelo, commit.ficheiros);
        if (!ficheirosLocais) return erro(modelo, "Operação interrompida: o destino substituiria um ficheiro ignorado.");
        const atualizado = {

            ...modelo,

            branches: {

                ...modelo.branches,

                [modelo.branchAtual]: origem

            },

            ficheiros: ficheirosLocais,

            staging: {}

        };

        const mensagem =
            `Fast-forward: ramo ${nome} integrado.`;

        return sucesso(

            registarComando(
                atualizado,
                `git merge ${nome}`,
                mensagem
            ),

            mensagem

        );

    }

    return integrarHistoricos(modelo, atual, origem, nome, `git merge ${nome}`);

}


// Eliminar um ramo já integrado

export function eliminarBranch(modelo, nome) {

    if (!Object.hasOwn(modelo.branches, nome)) {

        return erro(
            modelo,
            "O ramo não existe."
        );

    }

    if (nome === "main") {

        return erro(
            modelo,
            "O ramo principal está protegido."
        );

    }

    if (nome === modelo.branchAtual) {

        return erro(
            modelo,
            "Não podes eliminar o ramo atual."
        );

    }

    if (!eAntecessor(
        modelo,
        modelo.branches[nome],
        modelo.branches[modelo.branchAtual]
    )) {

        return erro(
            modelo,
            "O ramo possui commits ainda não integrados."
        );

    }

    const branches = { ...modelo.branches };

    delete branches[nome];

    const atualizado = {

        ...modelo,
        branches

    };

    const mensagem =
        `Ramo ${nome} eliminado.`;

    return sucesso(

        registarComando(
            atualizado,
            `git branch -d ${nome}`,
            mensagem
        ),

        mensagem

    );

}

// ==========================================
// REMOTE REPOSITORY
// ==========================================


// Normalizar os dados do repositório remoto

export function obterDadosRemote(modelo) {

    return {

        branches: modelo.branchesRemotas || {},

        commits: modelo.commitsRemotos || [],

        referencias: modelo.referenciasRemotas || {}

    };

}


// Reunir commits sem duplicações

function reunirCommitsRemote(...listas) {

    const mapa = new Map();

    listas.flat().forEach(commit => {

        mapa.set(commit.id, commit);

    });

    return [...mapa.values()];

}


// Obter os commits alcançáveis a partir de um ramo

function obterCommitsAlcancaveis(commits, idInicial) {

    const mapa = new Map(
        commits.map(commit => [commit.id, commit])
    );

    const visitados = new Set();

    const pendentes = [idInicial];

    while (pendentes.length) {

        const id = pendentes.pop();

        if (!id || visitados.has(id)) {
            continue;
        }

        const commit = mapa.get(id);

        if (!commit) {
            continue;
        }

        visitados.add(id);

        pendentes.push(...commit.pais);

    }

    return commits.filter(
        commit => visitados.has(commit.id)
    );

}


// Configurar o repositório remoto

export function configurarRemote(modelo, endereco) {

    endereco = endereco.trim();

    if (!modelo.inicializado) {

        return erro(
            modelo,
            "Inicializa primeiro o repositório."
        );

    }

    if (
        !/^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/?$/
            .test(endereco)
    ) {

        return erro(
            modelo,
            "Indica um endereço GitHub válido."
        );

    }

    if (modelo.remoto) {

        return erro(
            modelo,
            "O repositório origin já está configurado."
        );

    }

    const atualizado = {

        ...modelo,

        remoto: endereco,

        branchesRemotas: {},

        commitsRemotos: [],

        referenciasRemotas: {}

    };

    const mensagem =
        "Repositório remoto origin configurado.";

    return sucesso(

        registarComando(
            atualizado,
            `git remote add origin ${endereco}`,
            mensagem
        ),

        mensagem

    );

}


// Enviar commits para o repositório remoto

export function executarPush(modelo) {

    if (!modelo.remoto) {

        return erro(
            modelo,
            "Configura primeiro o repositório remoto."
        );

    }

    const ramo = modelo.branchAtual;

    const idLocal = modelo.branches[ramo];

    if (!idLocal) {

        return erro(
            modelo,
            "Cria primeiro um commit."
        );

    }

    const remote = obterDadosRemote(modelo);

    const idRemoto = remote.branches[ramo] || null;

    const todosCommits = reunirCommitsRemote(
        modelo.commits,
        remote.commits
    );

    const modeloCompleto = {

        ...modelo,

        commits: todosCommits

    };

    if (
        idRemoto &&
        !eAntecessor(
            modeloCompleto,
            idRemoto,
            idLocal
        )
    ) {

        return erro(

            modelo,

            "Push rejeitado: non-fast-forward. " +
            "O remoto possui alterações ainda não integradas."

        );

    }

    const commitsEnviar = obterCommitsAlcancaveis(
        modelo.commits,
        idLocal
    );

    const atualizado = {

        ...modelo,

        commitsRemotos: reunirCommitsRemote(
            remote.commits,
            commitsEnviar
        ),

        branchesRemotas: {

            ...remote.branches,

            [ramo]: idLocal

        },

        referenciasRemotas: {

            ...remote.referencias,

            [ramo]: idLocal

        }

    };

    const mensagem = idRemoto === idLocal

        ? "Everything up-to-date."

        : `Push concluído: origin/${ramo} atualizado.`;

    return sucesso(

        registarComando(
            atualizado,
            `git push origin ${ramo}`,
            mensagem
        ),

        mensagem

    );

}


// Obter commits remotos sem alterar o ramo atual

export function executarFetch(modelo) {

    if (!modelo.remoto) {

        return erro(
            modelo,
            "Configura primeiro o repositório remoto."
        );

    }

    const remote = obterDadosRemote(modelo);

    const commits = reunirCommitsRemote(
        modelo.commits,
        remote.commits
    );

    const novosCommits =
        commits.length - modelo.commits.length;

    const atualizado = {

        ...modelo,

        commits,

        referenciasRemotas: {
            ...remote.branches
        }

    };

    const mensagem =

        `Fetch concluído: ${novosCommits} novo(s) commit(s). ` +
        "O ramo atual e os ficheiros não foram alterados.";

    return sucesso(

        registarComando(
            atualizado,
            "git fetch origin",
            mensagem
        ),

        mensagem

    );

}


// Obter e integrar alterações remotas

export function executarPull(modelo) {

    if (!modelo.remoto) {

        return erro(
            modelo,
            "Configura primeiro o repositório remoto."
        );

    }

    if (existemAlteracoesPendentes(modelo)) {

        return erro(
            modelo,
            "Efetua primeiro um commit das alterações."
        );

    }

    const ramo = modelo.branchAtual;

    const remote = obterDadosRemote(modelo);

    const idLocal = modelo.branches[ramo] || null;

    const idRemoto = remote.branches[ramo];

    if (!idRemoto) {

        return erro(
            modelo,
            "O ramo ainda não existe no remoto."
        );

    }

    const resultadoFetch = executarFetch(modelo);

    if (!resultadoFetch.sucesso) {

        return resultadoFetch;

    }

    const atualizado = resultadoFetch.modelo;

    // O ramo local já contém os commits remotos

    if (eAntecessor(atualizado, idRemoto, idLocal)) {

        return sucesso(

            registarComando(
                atualizado,
                `git pull origin ${ramo}`,
                "Already up to date."
            ),

            "O ramo local já contém as alterações remotas."

        );

    }

    // Integrar históricos divergentes através de merge a três vias.
    if (!eAntecessor(atualizado, idLocal, idRemoto)) {
        return integrarHistoricos(
            atualizado, idLocal, idRemoto, `origin/${ramo}`,
            `git pull --no-rebase origin ${ramo}`
        );
    }

    const commit = atualizado.commits.find(
        item => item.id === idRemoto
    );

    if (!commit) {

        return erro(
            modelo,
            "Não foi possível localizar o commit remoto."
        );

    }

    const ficheirosLocais = preservarIgnorados(modelo, commit.ficheiros);
    if (!ficheirosLocais) return erro(modelo, "Operação interrompida: o destino substituiria um ficheiro ignorado.");
    const integrado = {

        ...atualizado,

        branches: {

            ...atualizado.branches,

            [ramo]: idRemoto

        },

        ficheiros: ficheirosLocais,

        staging: {}

    };

    const mensagem =

        `Pull concluído: ${ramo} atualizado por fast-forward.`;

    return sucesso(

        registarComando(
            integrado,
            `git pull origin ${ramo}`,
            mensagem
        ),

        mensagem

    );

}


// Simular o trabalho de outro programador

export function simularCommitRemoto(
    modelo,
    nome,
    conteudo,
    mensagemCommit
) {

    if (!modelo.remoto) {

        return erro(
            modelo,
            "Configura primeiro o repositório remoto."
        );

    }

    nome = nome.trim();

    mensagemCommit = mensagemCommit.trim();

    if (!nome || !mensagemCommit) {

        return erro(
            modelo,
            "Indica o ficheiro e a mensagem do commit."
        );

    }

    const ramo = modelo.branchAtual;

    const remote = obterDadosRemote(modelo);

    const idAnterior = remote.branches[ramo];

    if (!idAnterior) {

        return erro(
            modelo,
            "Executa primeiro git push neste ramo."
        );

    }

    const anterior = remote.commits.find(
        item => item.id === idAnterior
    );

    if (!anterior) {

        return erro(
            modelo,
            "Commit remoto anterior não encontrado."
        );

    }

    if (
        Object.hasOwn(anterior.ficheiros, nome) &&
        anterior.ficheiros[nome] === conteudo
    ) {

        return erro(
            modelo,
            "O conteúdo do ficheiro não foi alterado."
        );

    }

    // Criar um modelo temporário do repositório remoto

    const modeloTemporario = {

        ...modelo,

        branches: {
            ...remote.branches
        },

        commits: [...remote.commits],

        ficheiros: {
            ...anterior.ficheiros
        },

        staging: {}

    };

    const resultadoFicheiro = guardarFicheiro(

        modeloTemporario,
        nome,
        conteudo

    );

    if (!resultadoFicheiro.sucesso) {

        return erro(
            modelo,
            resultadoFicheiro.mensagem
        );

    }

    const resultadoStaging = adicionarStaging(

        resultadoFicheiro.modelo,
        nome

    );

    if (!resultadoStaging.sucesso) {

        return erro(
            modelo,
            resultadoStaging.mensagem
        );

    }

    const resultadoCommit = criarCommit(

        resultadoStaging.modelo,
        mensagemCommit

    );

    if (!resultadoCommit.sucesso) {

        return erro(
            modelo,
            resultadoCommit.mensagem
        );

    }

    const novoModelo = resultadoCommit.modelo;

    const novoId = novoModelo.branches[ramo];

    // Evitar colisões com identificadores locais

    const idsExistentes = new Set(

        reunirCommitsRemote(
            modelo.commits,
            remote.commits
        ).map(commit => commit.id)

    );

    let idFinal = novoId;

    while (idsExistentes.has(idFinal)) {

        idFinal = "r" +
            Math.random().toString(16).slice(2, 8);

    }

    const novoCommit = {

        ...novoModelo.commits.find(
            commit => commit.id === novoId
        ),

        id: idFinal,

        autor: "Colaborador remoto"

    };

    const atualizado = {

        ...modelo,

        commitsRemotos: [

            ...remote.commits,

            novoCommit

        ],

        branchesRemotas: {

            ...remote.branches,

            [ramo]: idFinal

        }

    };

    return sucesso(

        atualizado,

        `O colaborador remoto criou o commit ${idFinal}.`

    );

}


// Calcular diferenças entre os ramos

export function obterEstadoSincronizacao(modelo) {

    const remote = obterDadosRemote(modelo);

    const ramo = modelo.branchAtual;

    const idLocal = modelo.branches[ramo];

    const idRemoto = remote.branches[ramo];

    const todos = reunirCommitsRemote(

        modelo.commits,

        remote.commits

    );

    const locais = obterCommitsAlcancaveis(
        todos,
        idLocal
    );

    const remotos = obterCommitsAlcancaveis(
        todos,
        idRemoto
    );

    const idsLocais = new Set(
        locais.map(commit => commit.id)
    );

    const idsRemotos = new Set(
        remotos.map(commit => commit.id)
    );

    return {

        idLocal,

        idRemoto,

        idConhecido: remote.referencias[ramo],

        locais: locais.length,

        remotos: remotos.length,

        ahead: locais.filter(
            commit => !idsRemotos.has(commit.id)
        ).length,

        behind: remotos.filter(
            commit => !idsLocais.has(commit.id)
        ).length

    };

}

// Merge a três vias, ao nível do ficheiro.
function integrarHistoricos(modelo, idLocal, idOrigem, origem, comando, resolucoes = null) {
    if (existemAlteracoesPendentes(modelo)) {
        return erro(modelo, "Efetua primeiro um commit das alterações.");
    }
    const local = modelo.commits.find(c => c.id === idLocal);
    const remoto = modelo.commits.find(c => c.id === idOrigem);
    const comuns = modelo.commits.filter(c =>
        eAntecessor(modelo, c.id, idLocal) &&
        eAntecessor(modelo, c.id, idOrigem)
    );
    const bases = comuns.filter(c => !comuns.some(outro =>
        outro.id !== c.id && eAntecessor(modelo, c.id, outro.id)
    ));
    if (!local || !remoto || bases.length !== 1) {
        return erro(modelo, "Merge interrompido: não existe uma base comum única. Nenhum ficheiro foi alterado.");
    }
    const base = bases[0].ficheiros;
    const nomes = new Set([...Object.keys(base), ...Object.keys(local.ficheiros), ...Object.keys(remoto.ficheiros)]);
    const ler = (obj, nome) => Object.hasOwn(obj, nome) ? obj[nome] : undefined;
    const entradas = [];
    const conflitos = [];
    for (const nome of nomes) {
        const b = ler(base, nome);
        const l = ler(local.ficheiros, nome);
        const r = ler(remoto.ficheiros, nome);
        let valor;
        if (l === r) valor = l;
        else if (l === b) valor = r;
        else if (r === b) valor = l;
        else {
            conflitos.push(nome);
            if (!resolucoes || !Object.hasOwn(resolucoes, nome)) continue;
            valor = resolucoes[nome] === null ? undefined : resolucoes[nome];
        }
        if (valor !== undefined) entradas.push([nome, valor]);
    }
    if (conflitos.some(nome => !resolucoes || !Object.hasOwn(resolucoes, nome))) {
        return erro(modelo, `Merge interrompido: conflito em ${conflitos.join(", ")}. Nenhum ficheiro foi alterado.`);
    }
    const ficheiros = Object.fromEntries(entradas);
    const ids = new Set([...modelo.commits, ...(modelo.commitsRemotos || [])].map(c => c.id));
    let id;
    do { id = crypto.randomUUID().replaceAll("-", "").slice(0, 7); } while (ids.has(id));
    const commit = {
        id,
        mensagem: `Merge de ${origem} em ${modelo.branchAtual}`,
        data: new Date().toISOString(),
        branch: modelo.branchAtual,
        pais: [idLocal, idOrigem],
        ficheiros,
        alteracoes: [...nomes].filter(nome => ler(ficheiros, nome) !== ler(local.ficheiros, nome))
    };
    const ficheirosLocais = preservarIgnorados(modelo, ficheiros);
    if (!ficheirosLocais) return erro(modelo, "Operação interrompida: o destino substituiria um ficheiro ignorado.");
    const atualizado = {
        ...modelo,
        commits: [...modelo.commits, commit],
        branches: {...modelo.branches, [modelo.branchAtual]: id},
        ficheiros: ficheirosLocais,
        staging: {}
    };
    const mensagem = `Merge a três vias concluído. Commit ${id} criado com dois pais.`;
    return sucesso(registarComando(atualizado, comando, mensagem), mensagem);
}


// Consultar conflitos sem modificar o repositório.
export function obterConflitosRemote(modelo) {
    const ramo = modelo.branchAtual;
    const remote = obterDadosRemote(modelo);
    const idLocal = modelo.branches[ramo];
    const idRemoto = remote.branches[ramo];
    if (!modelo.remoto || !idLocal || !idRemoto || remote.referencias[ramo] !== idRemoto) return null;
    const local = modelo.commits.find(c => c.id === idLocal);
    const remoto = modelo.commits.find(c => c.id === idRemoto);
    if (!local || !remoto || eAntecessor(modelo, idLocal, idRemoto) || eAntecessor(modelo, idRemoto, idLocal)) return null;
    const comuns = modelo.commits.filter(c => eAntecessor(modelo, c.id, idLocal) && eAntecessor(modelo, c.id, idRemoto));
    const bases = comuns.filter(c => !comuns.some(outro => outro.id !== c.id && eAntecessor(modelo, c.id, outro.id)));
    if (bases.length !== 1) return null;
    const base = bases[0].ficheiros;
    const ler = (obj, nome) => Object.hasOwn(obj, nome) ? obj[nome] : null;
    const nomes = new Set([...Object.keys(base), ...Object.keys(local.ficheiros), ...Object.keys(remoto.ficheiros)]);
    const conflitos = [...nomes].sort().map(nome => ({nome, base: ler(base,nome), local: ler(local.ficheiros,nome), remoto: ler(remoto.ficheiros,nome)})).filter(c => c.local !== c.remoto && c.local !== c.base && c.remoto !== c.base);
    return conflitos.length ? {ramo, idLocal, idRemoto, idBase: bases[0].id, conflitos} : null;
}

export function resolverConflitosRemote(modelo, contexto, resolucoes) {
    const atual = obterConflitosRemote(modelo);
    if (!atual || atual.ramo !== contexto.ramo || atual.idLocal !== contexto.idLocal || atual.idRemoto !== contexto.idRemoto) return erro(modelo, "O histórico mudou. Atualiza as versões antes de resolver.");
    if (existemAlteracoesPendentes(modelo)) return erro(modelo, "Efetua primeiro um commit das alterações pendentes.");
    if (!resolucoes || atual.conflitos.some(c => !Object.hasOwn(resolucoes,c.nome) || (resolucoes[c.nome] !== null && typeof resolucoes[c.nome] !== "string"))) return erro(modelo, "Resolve todos os conflitos antes de concluir.");
    return integrarHistoricos(modelo, atual.idLocal, atual.idRemoto, `origin/${atual.ramo}`, `git merge origin/${atual.ramo} (resolução manual simulada)`, resolucoes);
}
