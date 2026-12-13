import { useState, useRef } from "react";

import {
    Card,
    Form,
    Button,
    Row,
    Col,
    Alert,
    ProgressBar,
    Nav
} from "react-bootstrap";

import {
    FaLightbulb,
    FaSave,
    FaDownload,
    FaUpload,
    FaTrash,
    FaFileAlt,
    FaArrowLeft,
    FaArrowRight,
    FaCheckCircle,
    FaCopy
} from "react-icons/fa";

import {
    anteprojetoInicial,
    secoesAnteprojeto,
    exemploAnteprojeto
} from "../data/ideiaAnteprojeto";

import {
    guardarDadosPAP,
    carregarDadosPAP,
    eliminarDadosPAP,
    exportarFicheiro,
    exportarJSON,
    importarJSON
} from "../services/servicoPAP";


// Validar e normalizar os dados do anteprojeto

function normalizarAnteprojeto(dados) {

    if (
        !dados ||
        typeof dados !== "object" ||
        Array.isArray(dados)
    ) {
        throw new Error("Formato de anteprojeto inválido.");
    }

    const resultado = { ...anteprojetoInicial };

    for (const chave of Object.keys(anteprojetoInicial)) {

        if (
            !Object.hasOwn(dados, chave) ||
            typeof dados[chave] !== "string"
        ) {
            throw new Error(
                "O ficheiro não contém um anteprojeto válido."
            );
        }

        resultado[chave] = dados[chave];
    }

    return resultado;
}


// Recuperar anteprojeto guardado

function recuperarAnteprojeto() {

    try {
        return normalizarAnteprojeto(
            carregarDadosPAP(
                "anteprojeto",
                anteprojetoInicial
            )
        );
    } catch {
        return { ...anteprojetoInicial };
    }
}


// Componente principal

function SimuladorAnteprojeto() {

    const [dados, setDados] = useState(
        recuperarAnteprojeto
    );

    const [secao, setSecao] = useState(0);

    const [mensagem, setMensagem] = useState(null);

    const [alterado, setAlterado] = useState(false);

    const ficheiroRef = useRef(null);


    // Calcular progresso

    const totalCampos =
        Object.keys(anteprojetoInicial).length;

    const preenchidos =
        Object.values(dados).filter(
            valor => valor.trim() !== ""
        ).length;

    const progresso = Math.round(
        preenchidos / totalCampos * 100
    );

    const secaoAtual = secoesAnteprojeto[secao];


    // Apresentar mensagem

    function informar(texto, tipo = "success") {

        setMensagem({
            texto,
            tipo
        });
    }


    // Alterar campo

    function alterarCampo(chave, valor) {

        setDados(anterior => ({
            ...anterior,
            [chave]: valor
        }));

        setAlterado(true);
        setMensagem(null);
    }


    // Guardar anteprojeto

    function guardar() {

        const resultado = guardarDadosPAP(
            "anteprojeto",
            dados
        );

        informar(
            resultado.mensagem,
            resultado.sucesso ? "success" : "danger"
        );

        if (resultado.sucesso) {
            setAlterado(false);
        }
    }


    // Carregar exemplo

    function carregarExemplo() {

        if (
            preenchidos > 0 &&
            !window.confirm(
                "Pretendes substituir o formulário atual pelo exemplo CodeLab Shop?"
            )
        ) {
            return;
        }

        setDados({ ...exemploAnteprojeto });

        setSecao(0);
        setAlterado(true);

        informar(
            "Exemplo CodeLab Shop carregado. Guarda-o se pretenderes conservar estes dados.",
            "info"
        );
    }


    // Construir documento de texto

    function construirTexto() {

        const linhas = [
            "CODELAB — LABORATÓRIO PAP",
            "IDEIA E ANTEPROJETO",
            "=".repeat(50),
            "",
            "Data de exportação: " +
            new Date().toLocaleDateString("pt-PT"),
            ""
        ];

        secoesAnteprojeto.forEach((item, indice) => {

            linhas.push(
                `${indice + 1}. ${item.titulo.toUpperCase()}`
            );

            linhas.push("-".repeat(50));
            linhas.push("");

            item.campos.forEach(campo => {

                linhas.push(campo.titulo + ":");

                linhas.push(
                    dados[campo.chave].trim() ||
                    "Por preencher"
                );

                linhas.push("");
            });
        });

        linhas.push(
            "Documento de trabalho — CodeLab Project Builder"
        );

        return linhas.join("\n");
    }


    // Construir nome do ficheiro

    function obterNomeFicheiro() {

        const nome = dados.nomeProjeto
            .trim()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/[^a-zA-Z0-9_-]+/g, "-")
            .replace(/^-+|-+$/g, "")
            .slice(0, 80);

        return "Anteprojeto-" + (nome || "PAP");
    }


    // Exportar TXT

    function exportarTexto() {

        try {
            exportarFicheiro(
                obterNomeFicheiro() + ".txt",
                construirTexto()
            );

            informar("Exportação TXT iniciada.");

        } catch {
            informar(
                "Não foi possível exportar o documento.",
                "danger"
            );
        }
    }


    // Exportar JSON

    function exportarProjeto() {

        try {
            exportarJSON(
                obterNomeFicheiro() + ".json",
                {
                    tipo: "codelab-anteprojeto",
                    versao: 1,
                    exportadoEm: new Date().toISOString(),
                    dados
                }
            );

            informar("Exportação JSON iniciada.");

        } catch {
            informar(
                "Não foi possível exportar o projeto.",
                "danger"
            );
        }
    }


    // Importar JSON

    async function importarProjeto(evento) {

        const ficheiro = evento.target.files[0];

        if (!ficheiro) {
            return;
        }

        try {

            const conteudo = await importarJSON(ficheiro);

            if (
                conteudo?.tipo !== "codelab-anteprojeto" ||
                conteudo?.versao !== 1
            ) {
                throw new Error(
                    "O ficheiro não é um anteprojeto CodeLab compatível."
                );
            }

            const novosDados = normalizarAnteprojeto(
                conteudo.dados
            );

            if (
                preenchidos > 0 &&
                !window.confirm(
                    "Pretendes substituir os dados atuais pelo anteprojeto importado?"
                )
            ) {
                return;
            }

            setDados(novosDados);
            setSecao(0);
            setAlterado(true);

            informar(
                "Anteprojeto importado. Guarda-o para conservar os dados neste navegador."
            );

        } catch (erro) {

            informar(
                "Erro na importação: " + erro.message,
                "danger"
            );

        } finally {

            evento.target.value = "";
        }
    }


    // Copiar anteprojeto

    async function copiarAnteprojeto() {

        try {

            await navigator.clipboard.writeText(
                construirTexto()
            );

            informar("Anteprojeto copiado.");

        } catch {

            informar(
                "Não foi possível copiar. Utiliza a exportação TXT.",
                "warning"
            );
        }
    }


    // Reiniciar anteprojeto

    function reiniciar() {

        if (
            !window.confirm(
                "Pretendes eliminar o anteprojeto atual e os dados guardados neste navegador?"
            )
        ) {
            return;
        }

        const resultado = eliminarDadosPAP(
            "anteprojeto"
        );

        if (!resultado.sucesso) {

            informar(resultado.mensagem, "danger");
            return;
        }

        setDados({ ...anteprojetoInicial });
        setSecao(0);
        setAlterado(false);

        informar("Anteprojeto reiniciado.");
    }


    return (

        <Card className="shadow-sm mb-4">

            {/* Cabeçalho do laboratório */}

            <Card.Header
                className="text-white text-center py-4"
                style={{
                    backgroundColor: "#18543e"
                }}
            >

                <FaLightbulb size={45} />

                <h3 className="mt-3">
                    CodeLab Project Builder
                </h3>

                <p className="mb-0">
                    Da ideia ao anteprojeto da PAP
                </p>

            </Card.Header>


            <Card.Body>

                <Alert variant="info">

                    Preenche as diferentes secções para
                    organizar a ideia do teu projeto.
                    Guarda regularmente o trabalho e
                    exporta uma cópia de segurança.

                </Alert>


                {/* Progresso */}

                <div className="d-flex justify-content-between mb-2">

                    <strong>
                        Preenchimento do anteprojeto
                    </strong>

                    <strong className="text-success">
                        {preenchidos}/{totalCampos} campos
                    </strong>

                </div>

                <ProgressBar
                    now={progresso}
                    label={`${progresso}%`}
                    variant="success"
                    className="mb-3"
                    style={{ height: "24px" }}
                />

                {progresso === 100 && (

                    <Alert variant="success">

                        <FaCheckCircle />{" "}

                        Todos os campos estão preenchidos.
                        Revê o conteúdo antes de entregar
                        o anteprojeto.

                    </Alert>

                )}

                {alterado && (

                    <p className="text-warning fw-semibold">

                        Existem alterações por guardar.

                    </p>

                )}


                {/* Navegação entre secções */}

                <Nav
                    variant="pills"
                    className="flex-column flex-md-row gap-2 mb-4"
                >

                    {secoesAnteprojeto.map(
                        (item, indice) => (

                            <Nav.Item key={item.titulo}>

                                <Nav.Link
                                    as="button"
                                    type="button"
                                    active={secao === indice}
                                    onClick={() =>
                                        setSecao(indice)
                                    }
                                    style={
                                        secao === indice
                                            ? {
                                                backgroundColor:
                                                    "#247650",
                                                color: "white"
                                            }
                                            : {
                                                color: "#247650"
                                            }
                                    }
                                >

                                    {indice + 1}.{" "}
                                    {item.titulo}

                                </Nav.Link>

                            </Nav.Item>

                        )
                    )}

                </Nav>


                {/* Formulário dinâmico */}

                <Card className="bg-light mb-4">

                    <Card.Body>

                        <h4 className="text-success mb-4">

                            {secao + 1}.{" "}
                            {secaoAtual.titulo}

                        </h4>

                        {secaoAtual.campos.map(campo => (

                            <Form.Group
                                key={campo.chave}
                                controlId={
                                    "anteprojeto-" + campo.chave
                                }
                                className="mb-3"
                            >

                                <Form.Label className="fw-semibold">

                                    {campo.titulo}

                                    {dados[campo.chave].trim() && (

                                        <FaCheckCircle
                                            className="text-success ms-2"
                                        />

                                    )}

                                </Form.Label>

                                <Form.Control
                                    as={
                                        campo.linhas === 1
                                            ? "input"
                                            : "textarea"
                                    }
                                    rows={
                                        campo.linhas > 1
                                            ? campo.linhas
                                            : undefined
                                    }
                                    value={dados[campo.chave]}
                                    placeholder={campo.exemplo}
                                    onChange={evento =>
                                        alterarCampo(
                                            campo.chave,
                                            evento.target.value
                                        )
                                    }
                                />

                            </Form.Group>

                        ))}

                    </Card.Body>

                </Card>


                {/* Botões de navegação */}

                <div className="d-flex justify-content-between mb-4">

                    <Button
                        variant="outline-success"
                        disabled={secao === 0}
                        onClick={() =>
                            setSecao(anterior => anterior - 1)
                        }
                    >

                        <FaArrowLeft /> Anterior

                    </Button>

                    <Button
                        variant="success"
                        disabled={
                            secao === secoesAnteprojeto.length - 1
                        }
                        onClick={() =>
                            setSecao(anterior => anterior + 1)
                        }
                    >

                        Seguinte <FaArrowRight />

                    </Button>

                </div>

                <hr />


                {/* Gestão do anteprojeto */}

                <h5 className="text-success mb-3">

                    Gestão do anteprojeto

                </h5>

                <Row className="g-2">

                    <Col md={6} lg={4}>

                        <Button
                            variant="success"
                            className="w-100"
                            onClick={guardar}
                        >

                            <FaSave /> Guardar anteprojeto

                        </Button>

                    </Col>

                    <Col md={6} lg={4}>

                        <Button
                            variant="outline-success"
                            className="w-100"
                            onClick={carregarExemplo}
                        >

                            <FaFileAlt /> Carregar exemplo

                        </Button>

                    </Col>

                    <Col md={6} lg={4}>

                        <Button
                            variant="outline-success"
                            className="w-100"
                            onClick={copiarAnteprojeto}
                        >

                            <FaCopy /> Copiar anteprojeto

                        </Button>

                    </Col>

                    <Col md={6} lg={4}>

                        <Button
                            variant="outline-primary"
                            className="w-100"
                            onClick={exportarTexto}
                        >

                            <FaDownload /> Exportar TXT

                        </Button>

                    </Col>

                    <Col md={6} lg={4}>

                        <Button
                            variant="outline-primary"
                            className="w-100"
                            onClick={exportarProjeto}
                        >

                            <FaDownload /> Exportar JSON

                        </Button>

                    </Col>

                    <Col md={6} lg={4}>

                        <Button
                            variant="outline-primary"
                            className="w-100"
                            onClick={() =>
                                ficheiroRef.current.click()
                            }
                        >

                            <FaUpload /> Importar JSON

                        </Button>

                    </Col>

                </Row>

                <input
                    ref={ficheiroRef}
                    type="file"
                    accept=".json,application/json"
                    hidden
                    onChange={importarProjeto}
                />

                <Button
                    variant="outline-danger"
                    className="mt-3"
                    onClick={reiniciar}
                >

                    <FaTrash /> Reiniciar anteprojeto

                </Button>


                {/* Mensagens */}

                {mensagem && (

                    <Alert
                        variant={mensagem.tipo}
                        className="mt-3"
                        dismissible
                        onClose={() => setMensagem(null)}
                    >

                        {mensagem.texto}

                    </Alert>

                )}


                {/* Informação sobre persistência */}

                <Alert variant="secondary" className="mt-4 mb-0">

                    <strong>Armazenamento local:</strong>{" "}

                    os dados guardados permanecem neste
                    navegador. Não são enviados para um
                    servidor nem partilhados automaticamente
                    com o professor.

                    <br />

                    Exporta regularmente um ficheiro JSON
                    para poderes recuperar o trabalho
                    noutro computador. Evita introduzir
                    palavras-passe ou dados pessoais sensíveis.

                </Alert>

            </Card.Body>

        </Card>
    );
}

export default SimuladorAnteprojeto;