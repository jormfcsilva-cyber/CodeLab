import { useState, useRef } from "react";

import {
    Alert,
    Badge,
    Button,
    Card,
    Col,
    Form,
    ProgressBar,
    Row,
    Table
} from "react-bootstrap";

import {
    FaCalendarAlt,
    FaPlus,
    FaEdit,
    FaTrash,
    FaSave,
    FaFileCsv,
    FaFileExport,
    FaFileImport,
    FaUndo,

} from "react-icons/fa";

import {
    fasesProjeto,
    tarefaInicial,
    planeamentoInicial,
    exemploPlaneamento
} from "../data/planeamentoGantt";

import {
    carregarDadosPAP,
    guardarDadosPAP,
    exportarFicheiro
} from "../services/servicoPAP";

import {
    calcularDuracao,
    validarTarefa,
    obterEstado,
    obterVarianteEstado,
    calcularEstatisticas,
    formatarData,
    normalizarPlaneamento,
    exportarPlaneamentoCSV
} from "../services/servicoGantt";

import DiagramaGantt from "./DiagramaGantt";


// Recuperar planeamento guardado

function carregarPlaneamentoInicial() {

    try {

        const guardado = carregarDadosPAP(
            "planeamento",
            null
        );

        if (guardado) {
            return normalizarPlaneamento(guardado);
        }

        const anteprojeto = carregarDadosPAP(
            "anteprojeto",
            null
        );

        return {
            ...planeamentoInicial,
            nomeProjeto:
                anteprojeto?.nomeProjeto ?? ""
        };

    } catch {

        return {
            ...planeamentoInicial
        };
    }
}


// Componente principal

function SimuladorGantt() {

    const [planeamento, setPlaneamento] =
        useState(carregarPlaneamentoInicial);

    const [tarefa, setTarefa] = useState({
        ...tarefaInicial
    });

    const [idEdicao, setIdEdicao] =
        useState(null);

    const [mensagem, setMensagem] =
        useState(null);

    const [erros, setErros] =
        useState([]);

    const [filtroFase, setFiltroFase] =
        useState("");

    const [filtroEstado, setFiltroEstado] =
        useState("");

    const inputFicheiro = useRef(null);

    const formularioRef = useRef(null);


    // Valores calculados

    const estatisticas = calcularEstatisticas(
        planeamento.tarefas
    );

    const duracao = calcularDuracao(
        tarefa.inicio,
        tarefa.fim
    );

    const tarefasOrdenadas = [
        ...planeamento.tarefas
    ].sort(
        (a, b) =>
            a.inicio.localeCompare(b.inicio)
    );

    const tarefasFiltradas =
        tarefasOrdenadas.filter(t => {

            const faseValida =
                !filtroFase ||
                t.fase === filtroFase;

            const estadoValido =
                !filtroEstado ||
                obterEstado(t) === filtroEstado;

            return faseValida && estadoValido;
        });


    // Apresentar mensagem

    function mostrarMensagem(
        texto,
        tipo = "success"
    ) {

        setMensagem({
            texto,
            tipo
        });
    }


    // Atualizar campo do formulário

    function alterarCampo(evento) {

        const { name, value } = evento.target;

        setTarefa(anterior => ({
            ...anterior,
            [name]: value
        }));
    }


    // Limpar formulário

    function limparFormulario() {

        setTarefa({
            ...tarefaInicial
        });

        setIdEdicao(null);

        setErros([]);
    }


    // Adicionar ou atualizar tarefa

    function guardarTarefa(evento) {

        evento.preventDefault();

        const resultado = validarTarefa(tarefa);

        if (!resultado.valido) {

            setErros(resultado.erros);

            return;
        }

        if (
            !idEdicao &&
            planeamento.tarefas.length >= 500
        ) {

            setErros([
                "Limite de 500 tarefas atingido."
            ]);

            return;
        }

        if (idEdicao) {

            setPlaneamento(anterior => ({
                ...anterior,

                tarefas: anterior.tarefas.map(t =>
                    t.id === idEdicao
                        ? {
                            id: idEdicao,
                            ...resultado.dados
                        }
                        : t
                )
            }));

            mostrarMensagem(
                "Tarefa atualizada com sucesso."
            );

        } else {

            const novaTarefa = {
                id: crypto.randomUUID(),
                ...resultado.dados
            };

            setPlaneamento(anterior => ({
                ...anterior,

                tarefas: [
                    ...anterior.tarefas,
                    novaTarefa
                ]
            }));

            mostrarMensagem(
                "Tarefa adicionada com sucesso."
            );
        }

        limparFormulario();
    }


    // Editar tarefa

    function editarTarefa(t) {

        setTarefa({
            nome: t.nome,
            fase: t.fase,
            inicio: t.inicio,
            fim: t.fim,
            progresso: t.progresso,
            observacoes: t.observacoes
        });

        setIdEdicao(t.id);

        setErros([]);

        formularioRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }


    // Eliminar tarefa

    function eliminarTarefa(id) {

        const confirmacao = window.confirm(
            "Pretendes eliminar esta tarefa?"
        );

        if (!confirmacao) {
            return;
        }

        setPlaneamento(anterior => ({
            ...anterior,

            tarefas: anterior.tarefas.filter(
                t => t.id !== id
            )
        }));

        if (idEdicao === id) {
            limparFormulario();
        }

        mostrarMensagem(
            "Tarefa eliminada."
        );
    }


    // Atualizar diretamente o progresso

    function atualizarProgresso(id, valor) {

        const progresso = Number(valor);

        if (
            !Number.isInteger(progresso) ||
            progresso < 0 ||
            progresso > 100
        ) {
            return;
        }

        setPlaneamento(anterior => ({
            ...anterior,

            tarefas: anterior.tarefas.map(t =>
                t.id === id
                    ? { ...t, progresso }
                    : t
            )
        }));

        if (idEdicao === id) {

            setTarefa(anterior => ({
                ...anterior,
                progresso
            }));
        }
    }


    // Guardar no localStorage

    function guardarPlaneamento() {

        try {

            const dados =
                normalizarPlaneamento(planeamento);

            guardarDadosPAP(
                "planeamento",
                dados
            );

            mostrarMensagem(
                "Planeamento guardado neste navegador."
            );

        } catch (erro) {

            mostrarMensagem(
                erro.message ||
                "Não foi possível guardar.",
                "danger"
            );
        }
    }


    // Recuperar planeamento guardado

    function recuperarPlaneamento() {

        try {

            const dados = carregarDadosPAP(
                "planeamento",
                null
            );

            if (!dados) {

                mostrarMensagem(
                    "Não existe um planeamento guardado.",
                    "warning"
                );

                return;
            }

            const normalizado =
                normalizarPlaneamento(dados);

            if (!window.confirm(
                "Recuperar o planeamento guardado? " +
                "As alterações atuais serão substituídas."
            )) {
                return;
            }

            setPlaneamento(normalizado);

            limparFormulario();

            mostrarMensagem(
                "Planeamento recuperado."
            );

        } catch (erro) {

            mostrarMensagem(
                erro.message,
                "danger"
            );
        }
    }


    // Carregar exemplo didático

    function carregarExemplo() {

        if (!window.confirm(
            "Carregar o exemplo CodeLab Shop? " +
            "O planeamento atual será substituído."
        )) {
            return;
        }

        setPlaneamento(
            normalizarPlaneamento(
                exemploPlaneamento
            )
        );

        setFiltroFase("");
        setFiltroEstado("");

        limparFormulario();

        mostrarMensagem(
            "Exemplo CodeLab Shop carregado."
        );
    }


    // Criar novo planeamento

    function novoPlaneamento() {

        if (!window.confirm(
            "Iniciar um novo planeamento?"
        )) {
            return;
        }

        const anteprojeto = carregarDadosPAP(
            "anteprojeto",
            null
        );

        setPlaneamento({
            nomeProjeto:
                anteprojeto?.nomeProjeto ?? "",
            tarefas: []
        });

        setFiltroFase("");
        setFiltroEstado("");

        limparFormulario();

        mostrarMensagem(
            "Novo planeamento iniciado."
        );
    }


    // Recuperar nome do anteprojeto

    function recuperarNomeProjeto() {

        const anteprojeto = carregarDadosPAP(
            "anteprojeto",
            null
        );

        const nome = anteprojeto?.nomeProjeto;

        if (!nome) {

            mostrarMensagem(
                "Não existe um nome de projeto " +
                "guardado no anteprojeto.",
                "warning"
            );

            return;
        }

        setPlaneamento(anterior => ({
            ...anterior,
            nomeProjeto: nome
        }));

        mostrarMensagem(
            "Nome do projeto recuperado."
        );
    }


    // Exportar em JSON

    function exportarJSON() {

        try {

            const dados =
                normalizarPlaneamento(planeamento);

            exportarFicheiro(
                "Planeamento-PAP.json",
                JSON.stringify(dados, null, 4),
                "application/json;charset=utf-8"
            );

            mostrarMensagem(
                "Exportação JSON preparada."
            );

        } catch (erro) {

            mostrarMensagem(
                erro.message,
                "danger"
            );
        }
    }


    // Exportar em CSV

    function exportarCSV() {

        try {

            exportarPlaneamentoCSV(
                normalizarPlaneamento(planeamento)
            );

            mostrarMensagem(
                "Exportação CSV preparada."
            );

        } catch (erro) {

            mostrarMensagem(
                erro.message,
                "danger"
            );
        }
    }


    // Importar ficheiro JSON

    async function importarJSON(evento) {

        const ficheiro =
            evento.target.files?.[0];

        if (!ficheiro) {
            return;
        }

        try {

            if (ficheiro.size > 2 * 1024 * 1024) {

                throw new Error(
                    "O ficheiro excede o limite de 2 MB."
                );
            }

            const texto = await ficheiro.text();

            const dados = JSON.parse(texto);

            const normalizado =
                normalizarPlaneamento(dados);

            if (!window.confirm(
                "Importar este planeamento? " +
                "Os dados atuais serão substituídos."
            )) {
                return;
            }

            setPlaneamento(normalizado);

            setFiltroFase("");
            setFiltroEstado("");

            limparFormulario();

            mostrarMensagem(
                "Planeamento importado com sucesso."
            );

        } catch (erro) {

            mostrarMensagem(
                "Erro na importação: " +
                erro.message,
                "danger"
            );

        } finally {

            evento.target.value = "";
        }
    }


    // Indicadores estatísticos

    const indicadores = [
        {
            titulo: "Total de tarefas",
            valor: estatisticas.total,
            cor: "dark"
        },
        {
            titulo: "Concluídas",
            valor: estatisticas.concluidas,
            cor: "success"
        },
        {
            titulo: "Em execução",
            valor: estatisticas.emExecucao,
            cor: "primary"
        },
        {
            titulo: "Atrasadas",
            valor: estatisticas.atrasadas,
            cor: "danger"
        },
        {
            titulo: "Pendentes",
            valor: estatisticas.pendentes,
            cor: "warning"
        },
        {
            titulo: "Planeadas",
            valor: estatisticas.planeadas,
            cor: "secondary"
        }
    ];


    return (

        <Card className="shadow-sm mb-4">

            <Card.Body>

                {/* Cabeçalho */}

                <div
                    className="text-center rounded p-4 mb-4 text-white"
                    style={{
                        backgroundColor: "#18543e"
                    }}
                >

                    <FaCalendarAlt size={45} />

                    <h2 className="mt-3">
                        CodeLab Gantt Lab
                    </h2>

                    <p className="mb-0">
                        Planear. Organizar. Executar.
                    </p>

                </div>


                {/* Mensagens */}

                {mensagem && (

                    <Alert
                        variant={mensagem.tipo}
                        dismissible
                        onClose={() => setMensagem(null)}
                    >
                        {mensagem.texto}
                    </Alert>

                )}


                {/* Identificação do projeto */}

                <Form.Group className="mb-3">

                    <Form.Label>
                        <strong>Nome do projeto</strong>
                    </Form.Label>

                    <Form.Control
                        value={planeamento.nomeProjeto}
                        placeholder="Nome da tua PAP"
                        maxLength={150}
                        onChange={evento =>
                            setPlaneamento(anterior => ({
                                ...anterior,
                                nomeProjeto:
                                    evento.target.value
                            }))
                        }
                    />

                </Form.Group>


                {/* Ferramentas */}

                <div className="d-flex flex-wrap gap-2 mb-4">

                    <Button
                        variant="success"
                        onClick={guardarPlaneamento}
                    >
                        <FaSave className="me-2" />
                        Guardar
                    </Button>

                    <Button
                        variant="outline-success"
                        onClick={recuperarPlaneamento}
                    >
                        <FaUndo className="me-2" />
                        Recuperar
                    </Button>

                    <Button
                        variant="outline-success"
                        onClick={recuperarNomeProjeto}
                    >
                        Nome do anteprojeto
                    </Button>

                    <Button
                        variant="outline-primary"
                        onClick={carregarExemplo}
                    >
                        Carregar exemplo
                    </Button>

                    <Button
                        variant="outline-secondary"
                        onClick={novoPlaneamento}
                    >
                        Novo planeamento
                    </Button>

                </div>


                {/* Indicadores */}

                <Row className="g-3 mb-4">

                    {indicadores.map(indicador => (

                        <Col
                            key={indicador.titulo}
                            xs={6}
                            md={4}
                            xl={2}
                        >

                            <Card className="h-100 text-center">

                                <Card.Body>

                                    <h2
                                        className={
                                            `text-${indicador.cor}`
                                        }
                                    >
                                        {indicador.valor}
                                    </h2>

                                    <small>
                                        {indicador.titulo}
                                    </small>

                                </Card.Body>

                            </Card>

                        </Col>

                    ))}

                </Row>


                {/* Progresso global */}

                <Card className="mb-4 bg-light">

                    <Card.Body>

                        <div className="d-flex justify-content-between">

                            <strong>
                                Progresso global do projeto
                            </strong>

                            <strong className="text-success">
                                {estatisticas.progresso}%
                            </strong>

                        </div>

                        <ProgressBar
                            className="mt-2"
                            now={estatisticas.progresso}
                            variant="success"
                            style={{ height: "22px" }}
                        />

                        <small className="text-muted">
                            Média das percentagens de
                            execução de todas as tarefas.
                        </small>

                    </Card.Body>

                </Card>


                {/* Formulário */}

                <div ref={formularioRef}>

                    <Card className="mb-4">

                        <Card.Header>

                            <strong>

                                {idEdicao
                                    ? "Editar tarefa"
                                    : "Adicionar nova tarefa"}

                            </strong>

                        </Card.Header>

                        <Card.Body>

                            {erros.length > 0 && (

                                <Alert variant="danger">

                                    {erros.map((erro, i) => (

                                        <div key={i}>
                                            • {erro}
                                        </div>

                                    ))}

                                </Alert>

                            )}

                            <Form
                                noValidate
                                onSubmit={guardarTarefa}
                            >

                                <Row className="g-3">

                                    <Col md={8}>

                                        <Form.Label>
                                            Nome da tarefa
                                        </Form.Label>

                                        <Form.Control
                                            name="nome"
                                            value={tarefa.nome}
                                            onChange={alterarCampo}
                                            maxLength={150}
                                            placeholder="Ex.: Criar modelo ER"
                                        />

                                    </Col>

                                    <Col md={4}>

                                        <Form.Label>
                                            Fase do projeto
                                        </Form.Label>

                                        <Form.Select
                                            name="fase"
                                            value={tarefa.fase}
                                            onChange={alterarCampo}
                                        >

                                            {fasesProjeto.map(fase => (

                                                <option
                                                    key={fase}
                                                    value={fase}
                                                >
                                                    {fase}
                                                </option>

                                            ))}

                                        </Form.Select>

                                    </Col>

                                    <Col md={4}>

                                        <Form.Label>
                                            Data de início
                                        </Form.Label>

                                        <Form.Control
                                            type="date"
                                            name="inicio"
                                            value={tarefa.inicio}
                                            onChange={alterarCampo}
                                        />

                                    </Col>

                                    <Col md={4}>

                                        <Form.Label>
                                            Data de conclusão
                                        </Form.Label>

                                        <Form.Control
                                            type="date"
                                            name="fim"
                                            value={tarefa.fim}
                                            onChange={alterarCampo}
                                        />

                                    </Col>

                                    <Col md={4}>

                                        <Form.Label>
                                            Duração
                                        </Form.Label>

                                        <Form.Control
                                            readOnly
                                            value={`${duracao} dias`}
                                        />

                                    </Col>

                                    <Col md={12}>

                                        <Form.Label>

                                            Execução da tarefa:
                                            {" "}
                                            <strong>
                                                {tarefa.progresso}%
                                            </strong>

                                        </Form.Label>

                                        <Form.Range
                                            name="progresso"
                                            min={0}
                                            max={100}
                                            step={1}
                                            value={tarefa.progresso}
                                            onChange={alterarCampo}
                                        />

                                    </Col>

                                    <Col md={12}>

                                        <Form.Label>
                                            Observações
                                        </Form.Label>

                                        <Form.Control
                                            as="textarea"
                                            rows={2}
                                            name="observacoes"
                                            value={tarefa.observacoes}
                                            onChange={alterarCampo}
                                        />

                                    </Col>

                                </Row>

                                <div className="d-flex gap-2 mt-3">

                                    <Button
                                        type="submit"
                                        variant="success"
                                    >

                                        {idEdicao
                                            ? <FaSave className="me-2" />
                                            : <FaPlus className="me-2" />}

                                        {idEdicao
                                            ? "Atualizar tarefa"
                                            : "Adicionar tarefa"}

                                    </Button>

                                    <Button
                                        variant="outline-secondary"
                                        onClick={limparFormulario}
                                    >
                                        {idEdicao
                                            ? "Cancelar edição"
                                            : "Limpar"}
                                    </Button>

                                </div>

                            </Form>

                        </Card.Body>

                    </Card>

                </div>


                {/* Filtros */}

                <h4 className="text-success">
                    Tarefas do projeto
                </h4>

                <Row className="g-3 mb-3">

                    <Col md={6}>

                        <Form.Select
                            value={filtroFase}
                            onChange={evento =>
                                setFiltroFase(
                                    evento.target.value
                                )
                            }
                        >

                            <option value="">
                                Todas as fases
                            </option>

                            {fasesProjeto.map(fase => (

                                <option
                                    key={fase}
                                    value={fase}
                                >
                                    {fase}
                                </option>

                            ))}

                        </Form.Select>

                    </Col>

                    <Col md={6}>

                        <Form.Select
                            value={filtroEstado}
                            onChange={evento =>
                                setFiltroEstado(
                                    evento.target.value
                                )
                            }
                        >

                            <option value="">
                                Todos os estados
                            </option>

                            {[
                                "Concluída",
                                "Em execução",
                                "Atrasada",
                                "Pendente",
                                "Planeada"
                            ].map(estado => (

                                <option
                                    key={estado}
                                    value={estado}
                                >
                                    {estado}
                                </option>

                            ))}

                        </Form.Select>

                    </Col>

                </Row>


                {/* Tabela de tarefas */}

                {tarefasFiltradas.length === 0 ? (

                    <Alert variant="light">
                        Não existem tarefas para apresentar.
                    </Alert>

                ) : (

                    <Table
                        responsive
                        bordered
                        hover
                        size="sm"
                        className="align-middle mb-4"
                    >

                        <thead className="table-success">

                            <tr>
                                <th>Tarefa / Fase</th>
                                <th>Início</th>
                                <th>Conclusão</th>
                                <th>Dias</th>
                                <th>Execução</th>
                                <th>Estado</th>
                                <th>Ações</th>
                            </tr>

                        </thead>

                        <tbody>

                            {tarefasFiltradas.map(t => {

                                const estado =
                                    obterEstado(t);

                                return (

                                    <tr key={t.id}>

                                        <td>

                                            <strong>
                                                {t.nome}
                                            </strong>

                                            <div className="small text-muted">
                                                {t.fase}
                                            </div>

                                            {t.observacoes && (

                                                <div className="small">
                                                    {t.observacoes}
                                                </div>

                                            )}

                                        </td>

                                        <td>
                                            {formatarData(t.inicio)}
                                        </td>

                                        <td>
                                            {formatarData(t.fim)}
                                        </td>

                                        <td className="text-center">

                                            {calcularDuracao(
                                                t.inicio,
                                                t.fim
                                            )}

                                        </td>

                                        <td style={{ minWidth: "110px" }}>

                                            <Form.Range
                                                min={0}
                                                max={100}
                                                step={1}
                                                value={t.progresso}
                                                aria-label={
                                                    `Execução de ${t.nome}`
                                                }
                                                onChange={evento =>
                                                    atualizarProgresso(
                                                        t.id,
                                                        evento.target.value
                                                    )
                                                }
                                            />

                                            <div className="text-center small">
                                                {t.progresso}%
                                            </div>

                                        </td>

                                        <td>

                                            <Badge
                                                bg={
                                                    obterVarianteEstado(
                                                        estado
                                                    )
                                                }
                                                text={
                                                    estado === "Pendente"
                                                        ? "dark"
                                                        : undefined
                                                }
                                            >
                                                {estado}
                                            </Badge>

                                        </td>

                                        <td>

                                            <div className="d-flex gap-1">

                                                <Button
                                                    size="sm"
                                                    variant="outline-primary"
                                                    title="Editar tarefa"
                                                    aria-label={
                                                        `Editar ${t.nome}`
                                                    }
                                                    onClick={() =>
                                                        editarTarefa(t)
                                                    }
                                                >
                                                    <FaEdit />
                                                </Button>

                                                <Button
                                                    size="sm"
                                                    variant="outline-danger"
                                                    title="Eliminar tarefa"
                                                    aria-label={
                                                        `Eliminar ${t.nome}`
                                                    }
                                                    onClick={() =>
                                                        eliminarTarefa(t.id)
                                                    }
                                                >
                                                    <FaTrash />
                                                </Button>

                                            </div>

                                        </td>

                                    </tr>
                                );
                            })}

                        </tbody>

                    </Table>

                )}


                {/* Diagrama de Gantt */}

                <DiagramaGantt
                    planeamento={planeamento}
                    tarefasVisiveis={tarefasFiltradas}
                />


                {/* Importação e exportação */}

                <Card className="bg-light">

                    <Card.Body>

                        <h5>
                            Importação e exportação
                        </h5>

                        <p className="small">

                            Exporta o planeamento para
                            trabalhar numa folha de cálculo
                            ou guardar uma cópia de segurança.

                        </p>

                        <div className="d-flex flex-wrap gap-2">

                            <Button
                                variant="outline-success"
                                onClick={exportarCSV}
                            >
                                <FaFileCsv className="me-2" />
                                Exportar CSV
                            </Button>

                            <Button
                                variant="outline-primary"
                                onClick={exportarJSON}
                            >
                                <FaFileExport className="me-2" />
                                Exportar JSON
                            </Button>

                            <Button
                                variant="outline-secondary"
                                onClick={() =>
                                    inputFicheiro.current?.click()
                                }
                            >
                                <FaFileImport className="me-2" />
                                Importar JSON
                            </Button>

                        </div>

                        <input
                            ref={inputFicheiro}
                            type="file"
                            accept=".json,application/json"
                            className="d-none"
                            onChange={importarJSON}
                        />

                    </Card.Body>

                </Card>

                <Alert
                    variant="info"
                    className="mt-4 mb-0"
                >

                    <strong>Importante:</strong>
                    {" "}
                    utiliza o botão Guardar antes de
                    sair desta página. Os dados são
                    armazenados localmente neste navegador.
                    Exporta regularmente uma cópia em JSON.

                </Alert>

            </Card.Body>

        </Card>
    );
}

export default SimuladorGantt;