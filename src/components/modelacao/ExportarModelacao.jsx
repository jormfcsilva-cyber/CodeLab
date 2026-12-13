import { useRef, useState } from "react";

import {
    Alert,
    Button,
    Card,
    Col,
    Row,
    Table
} from "react-bootstrap";

import {
    FaDownload,
    FaUpload,
    FaPrint,
    FaFileAlt,
    FaFileCode,
    FaImage
} from "react-icons/fa";

import {
    modeloValido
} from "../../services/servicoModelacao";

function ExportarModelacao({
    modelo,
    atualizarModelo
}) {

    const inputRef = useRef(null);
    const relatorioRef = useRef(null);

    const [mensagem, setMensagem] = useState(null);

    function informar(texto, tipo = "success") {
        setMensagem({ texto, tipo });
    }

    function nomeFicheiro() {
        return (modelo.projeto || "CodeLab")
            .replace(/[^\p{L}\p{N}_-]+/gu, "-");
    }

    function descarregar(blob, nome) {

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = nome;

        document.body.appendChild(link);
        link.click();
        link.remove();

        setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    // Exportar todos os dados do projeto

    function exportarJSON() {

        const conteudo = JSON.stringify(modelo, null, 4);

        const blob = new Blob(
            [conteudo],
            { type: "application/json;charset=utf-8" }
        );

        descarregar(
            blob,
            `${nomeFicheiro()}-Modelacao.json`
        );

        informar("Exportação JSON concluída.");
    }

    // Validar os elementos internos do projeto

    function validarImportacao(dados) {

        if (!modeloValido(dados)) {
            return false;
        }

        const texto = valor =>
            typeof valor === "string";

        const objeto = valor =>
            valor !== null &&
            typeof valor === "object" &&
            !Array.isArray(valor);

        const camposTexto = (item, campos) =>
            objeto(item) &&
            campos.every(campo => texto(item[campo]));

        const idsValidos = lista =>
            lista.every(item =>
                objeto(item) &&
                texto(item.id) &&
                item.id.trim() !== ""
            ) &&
            new Set(lista.map(item => item.id)).size
            === lista.length;

        const colecoes = [
            dados.requisitos,
            dados.atores,
            dados.casosUtilizacao,
            dados.entidades,
            dados.relacionamentos,
            dados.interfaces
        ];

        if (!colecoes.every(idsValidos)) {
            return false;
        }

        const requisitosValidos =
            dados.requisitos.every(item =>
                camposTexto(item, [
                    "id",
                    "tipo",
                    "descricao",
                    "prioridade",
                    "estado"
                ])
            );

        const atoresValidos =
            dados.atores.every(item =>
                camposTexto(item, [
                    "id",
                    "nome",
                    "tipo",
                    "descricao"
                ])
            );

        const casosValidos =
            dados.casosUtilizacao.every(item =>

                camposTexto(item, [
                    "id",
                    "nome",
                    "preCondicao",
                    "fluxo",
                    "alternativa",
                    "posCondicao"
                ]) &&

                Array.isArray(item.atores) &&
                Array.isArray(item.requisitos) &&

                item.atores.every(id =>
                    dados.atores.some(a => a.id === id)
                ) &&

                item.requisitos.every(id =>
                    dados.requisitos.some(r => r.id === id)
                )
            );

        const entidadesValidas =
            dados.entidades.every(item =>

                camposTexto(item, [
                    "id",
                    "nome",
                    "descricao"
                ]) &&

                Array.isArray(item.atributos) &&

                item.atributos.every(atributo =>

                    camposTexto(atributo, [
                        "nome",
                        "tipo",
                        "chave"
                    ]) &&

                    typeof atributo.obrigatorio === "boolean"
                )
            );

        const relacionamentosValidos =
            dados.relacionamentos.every(item =>

                camposTexto(item, [
                    "id",
                    "origem",
                    "destino",
                    "cardinalidade",
                    "descricao"
                ]) &&

                ["1:1", "1:N", "N:M"]
                    .includes(item.cardinalidade) &&

                dados.entidades.some(
                    e => e.id === item.origem
                ) &&

                dados.entidades.some(
                    e => e.id === item.destino
                )
            );

        const interfacesValidas =
            dados.interfaces.every(item =>
                camposTexto(item, [
                    "id",
                    "nome",
                    "descricao",
                    "componentes"
                ])
            );

        return (
            requisitosValidos &&
            atoresValidos &&
            casosValidos &&
            entidadesValidas &&
            relacionamentosValidos &&
            interfacesValidas &&
            (
                dados.observacoes === undefined ||
                texto(dados.observacoes)
            )
        );
    }

    // Importar um projeto JSON

    async function importarJSON(e) {

        const ficheiro = e.target.files?.[0];

        e.target.value = "";

        if (!ficheiro) {
            return;
        }

        try {

            const conteudo = await ficheiro.text();

            const dados = JSON.parse(conteudo);

            if (!validarImportacao(dados)) {

                informar(
                    "O ficheiro não contém um modelo CodeLab válido.",
                    "danger"
                );

                return;
            }

            if (!window.confirm(
                "Importar este projeto? " +
                "Os dados atuais serão substituídos."
            )) {
                return;
            }

            atualizarModelo(() => ({
                ...dados,
                observacoes: dados.observacoes ?? ""
            }));

            informar(
                "Projeto importado. Clica em Guardar " +
                "para manter os dados neste navegador."
            );

        } catch (erro) {

            console.error(erro);

            informar(
                "Não foi possível importar o ficheiro JSON.",
                "danger"
            );
        }
    }

    // Obter o nome de um elemento através do ID

    function obterNome(lista, id) {

        return lista.find(
            item => item.id === id
        )?.nome || id;
    }

    // Localizar os diagramas existentes

    function obterDiagrama(tipo) {

        const identificacao = tipo === "UML"
            ? "Diagrama UML de casos de utilização"
            : "Diagrama Entidade-Relacionamento";

        return document.querySelector(
            `svg[aria-label="${identificacao}"]`
        );
    }

    // Preparar SVG independente

    function prepararSVG(tipo) {

        const original = obterDiagrama(tipo);

        if (!original) {
            throw new Error(
                `O diagrama ${tipo} ainda não está disponível.`
            );
        }

        const copia = original.cloneNode(true);

        const viewBox = original.viewBox.baseVal;

        const largura = viewBox.width;
        const altura = viewBox.height;

        copia.setAttribute(
            "xmlns",
            "http://www.w3.org/2000/svg"
        );

        copia.setAttribute("width", largura);
        copia.setAttribute("height", altura);

        copia.removeAttribute("style");

        const fundo = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "rect"
        );

        fundo.setAttribute("x", viewBox.x);
        fundo.setAttribute("y", viewBox.y);
        fundo.setAttribute("width", largura);
        fundo.setAttribute("height", altura);
        fundo.setAttribute("fill", "#ffffff");

        copia.insertBefore(fundo, copia.firstChild);

        const conteudo =
            new XMLSerializer().serializeToString(copia);

        return {
            conteudo,
            largura,
            altura
        };
    }

    // Exportar diagrama SVG

    function exportarSVG(tipo) {

        try {

            const { conteudo } = prepararSVG(tipo);

            const blob = new Blob(
                [conteudo],
                { type: "image/svg+xml;charset=utf-8" }
            );

            descarregar(
                blob,
                `${nomeFicheiro()}-${tipo}.svg`
            );

            informar(`Diagrama ${tipo} exportado.`);

        } catch (erro) {

            informar(erro.message, "warning");
        }
    }

    // Converter SVG para PNG

    async function exportarPNG(tipo) {

        let url;

        try {

            const {
                conteudo,
                largura,
                altura
            } = prepararSVG(tipo);

            const blob = new Blob(
                [conteudo],
                { type: "image/svg+xml;charset=utf-8" }
            );

            url = URL.createObjectURL(blob);

            const imagem = new Image();

            await new Promise((resolve, reject) => {

                imagem.onload = resolve;
                imagem.onerror = reject;
                imagem.src = url;
            });

            const canvas =
                document.createElement("canvas");

            const escala = Math.min(
                2,
                8192 / Math.max(largura, altura)
            );

            canvas.width = Math.round(largura * escala);
            canvas.height = Math.round(altura * escala);

            const ctx = canvas.getContext("2d");

            ctx.fillStyle = "#ffffff";

            ctx.fillRect(
                0,
                0,
                canvas.width,
                canvas.height
            );

            ctx.drawImage(
                imagem,
                0,
                0,
                canvas.width,
                canvas.height
            );

            const png = await new Promise(resolve =>
                canvas.toBlob(resolve, "image/png")
            );

            if (!png) {
                throw new Error(
                    "Não foi possível gerar a imagem."
                );
            }

            descarregar(
                png,
                `${nomeFicheiro()}-${tipo}.png`
            );

            informar(
                `Diagrama ${tipo} exportado em PNG.`
            );

        } catch (erro) {

            informar(
                erro.message ||
                "Não foi possível exportar o diagrama.",
                "danger"
            );

        } finally {

            if (url) {
                URL.revokeObjectURL(url);
            }
        }
    }

    // Imprimir ou guardar como PDF

    function imprimirRelatorio() {

        if (!relatorioRef.current) {
            return;
        }

        const janela = window.open(
            "",
            "_blank",
            "width=1000,height=800"
        );

        if (!janela) {

            informar(
                "Permite a abertura de janelas pop-up.",
                "warning"
            );

            return;
        }

        janela.document.open();

        janela.document.write(`
            <!DOCTYPE html>
            <html lang="pt-PT">
            <head>
                <meta charset="UTF-8">
                <title>CodeLab - Relatório técnico</title>

                <style>

                    @page {
                        size: A4;
                        margin: 18mm;
                    }

                    body {
                        font-family: Arial, sans-serif;
                        font-size: 11pt;
                        color: #263b32;
                        line-height: 1.5;
                    }

                    h1, h2, h3, h4, h5 {
                        color: #18543e;
                    }

                    h1, h2, h3, h4, h5 {
                        break-after: avoid;
                    }

                    table {
                        width: 100%;
                        border-collapse: collapse;
                        margin-bottom: 20px;
                    }

                    th, td {
                        border: 1px solid #cccccc;
                        padding: 8px;
                        text-align: left;
                        overflow-wrap: anywhere;
                    }

                    th {
                        background: #e2efe7;
                    }

                    tr {
                        break-inside: avoid;
                    }

                    thead {
                        display: table-header-group;
                    }

                    svg {
                        display: block;
                        width: 100%;
                        height: auto;
                        max-height: 220mm;
                        margin-bottom: 20px;
                    }

                    .text-muted {
                        color: #666666;
                    }

                    .mb-3, .mb-4 {
                        margin-bottom: 20px;
                    }

                    * {
                        print-color-adjust: exact;
                        -webkit-print-color-adjust: exact;
                    }

                </style>
            </head>

            <body></body>

            </html>
        `);

        janela.document.close();

        janela.document.body.appendChild(
            janela.document.importNode(
                relatorioRef.current,
                true
            )
        );

        // Acrescentar os diagramas ao relatório

        ["UML", "ER"].forEach(tipo => {

            const original = obterDiagrama(tipo);

            if (!original) {
                return;
            }

            const titulo =
                janela.document.createElement("h2");

            titulo.textContent = `Diagrama ${tipo}`;

            janela.document.body.appendChild(titulo);

            const copia =
                janela.document.importNode(original, true);

            copia.removeAttribute("style");

            copia.removeAttribute("width");
            copia.removeAttribute("height");

            janela.document.body.appendChild(copia);
        });

        const rodape =
            janela.document.createElement("p");

        rodape.textContent =
            "CodeLab — Aprender. Programar. Criar. Continuar.";

        rodape.style.textAlign = "center";
        rodape.style.color = "#247650";

        janela.document.body.appendChild(rodape);

        janela.focus();

        setTimeout(() => janela.print(), 400);
    }

    // Tabela reutilizável do relatório

    function tabela(titulos, linhas) {

        if (!linhas.length) {
            return (
                <p className="text-muted">
                    Sem elementos definidos.
                </p>
            );
        }

        return (

            <Table responsive bordered size="sm">

                <thead className="table-success">

                    <tr>

                        {titulos.map(titulo => (
                            <th key={titulo}>{titulo}</th>
                        ))}

                    </tr>

                </thead>

                <tbody>

                    {linhas.map((linha, i) => (

                        <tr key={i}>

                            {linha.map((valor, j) => (
                                <td
                                    key={j}
                                    style={{
                                        whiteSpace: "pre-wrap"
                                    }}
                                >
                                    {valor}
                                </td>
                            ))}

                        </tr>

                    ))}

                </tbody>

            </Table>
        );
    }

    return (

        <div>

            <h5 className="text-success">

                <FaDownload className="me-2" />

                Exportação da documentação

            </h5>

            <p className="text-muted">

                Guarda uma cópia do projeto e produz
                documentação para o relatório da PAP.

            </p>

            {mensagem && (

                <Alert
                    variant={mensagem.tipo}
                    dismissible
                    onClose={() => setMensagem(null)}
                >
                    {mensagem.texto}
                </Alert>

            )}

            <input
                ref={inputRef}
                type="file"
                accept=".json,application/json"
                style={{ display: "none" }}
                onChange={importarJSON}
            />

            <Row className="g-3 mb-4">

                <Col md={6}>

                    <Card className="h-100">

                        <Card.Body>

                            <h5 className="text-success">

                                <FaFileCode className="me-2" />

                                Dados do projeto

                            </h5>

                            <p>
                                Exporta ou recupera todos os
                                dados da análise e modelação.
                            </p>

                            <div className="d-flex flex-wrap gap-2">

                                <Button
                                    variant="success"
                                    onClick={exportarJSON}
                                >
                                    <FaDownload className="me-2" />
                                    Exportar JSON
                                </Button>

                                <Button
                                    variant="outline-success"
                                    onClick={() =>
                                        inputRef.current?.click()
                                    }
                                >
                                    <FaUpload className="me-2" />
                                    Importar JSON
                                </Button>

                            </div>

                        </Card.Body>

                    </Card>

                </Col>

                <Col md={6}>

                    <Card className="h-100">

                        <Card.Body>

                            <h5 className="text-success">

                                <FaFileAlt className="me-2" />

                                Relatório técnico

                            </h5>

                            <p>
                                Imprime a documentação ou
                                guarda-a em formato PDF.
                            </p>

                            <Button
                                variant="success"
                                onClick={imprimirRelatorio}
                            >
                                <FaPrint className="me-2" />

                                Imprimir / Guardar PDF

                            </Button>

                        </Card.Body>

                    </Card>

                </Col>

                {["UML", "ER"].map(tipo => (

                    <Col md={6} key={tipo}>

                        <Card className="h-100">

                            <Card.Body>

                                <h5 className="text-success">

                                    <FaImage className="me-2" />

                                    Diagrama {tipo}

                                </h5>

                                <p>

                                    Exporta o diagrama para
                                    integrar na documentação.

                                </p>

                                <div className="d-flex gap-2">

                                    <Button
                                        variant="outline-success"
                                        onClick={() =>
                                            exportarSVG(tipo)
                                        }
                                    >
                                        Exportar SVG
                                    </Button>

                                    <Button
                                        variant="outline-success"
                                        onClick={() =>
                                            exportarPNG(tipo)
                                        }
                                    >
                                        Exportar PNG
                                    </Button>

                                </div>

                            </Card.Body>

                        </Card>

                    </Col>

                ))}

            </Row>

            <Alert variant="info">

                O formato JSON permite continuar o trabalho
                noutro computador. O formato PDF destina-se
                à consulta e documentação do projeto.

            </Alert>

            {/* Pré-visualização do relatório */}

            <Card className="shadow-sm">

                <Card.Header
                    className="text-white"
                    style={{
                        backgroundColor: "#18543e"
                    }}
                >

                    Pré-visualização do relatório técnico

                </Card.Header>

                <Card.Body>

                    <div ref={relatorioRef}>

                        <h1 className="text-success">
                            {modelo.projeto || "Novo projeto"}
                        </h1>

                        <h4>
                            Análise e modelação
                        </h4>

                        <p className="text-muted">

                            Laboratório PAP — CodeLab

                            <br />

                            {new Date().toLocaleDateString("pt-PT")}

                        </p>

                        <hr />

                        <h4>1. Identificação do projeto</h4>

                        <p style={{ whiteSpace: "pre-wrap" }}>
                            {modelo.descricao || "Sem descrição."}
                        </p>

                        <h4>2. Requisitos</h4>

                        {tabela(
                            [
                                "ID",
                                "Tipo",
                                "Descrição",
                                "Prioridade",
                                "Estado"
                            ],

                            modelo.requisitos.map(item => [
                                item.id,
                                item.tipo,
                                item.descricao,
                                item.prioridade,
                                item.estado
                            ])
                        )}

                        <h4>3. Atores</h4>

                        {tabela(
                            [
                                "ID",
                                "Nome",
                                "Tipo",
                                "Descrição"
                            ],

                            modelo.atores.map(item => [
                                item.id,
                                item.nome,
                                item.tipo,
                                item.descricao
                            ])
                        )}

                        <h4>4. Casos de utilização</h4>

                        {modelo.casosUtilizacao.map(caso => (

                            <div
                                key={caso.id}
                                className="mb-4"
                            >

                                <h5>
                                    {caso.id} — {caso.nome}
                                </h5>

                                {tabela(
                                    ["Elemento", "Descrição"],
                                    [
                                        [
                                            "Atores",
                                            caso.atores.map(id =>
                                                obterNome(
                                                    modelo.atores,
                                                    id
                                                )
                                            ).join(", ")
                                        ],
                                        [
                                            "Requisitos",
                                            caso.requisitos.join(", ")
                                        ],
                                        [
                                            "Pré-condição",
                                            caso.preCondicao
                                        ],
                                        [
                                            "Fluxo principal",
                                            caso.fluxo
                                        ],
                                        [
                                            "Fluxo alternativo",
                                            caso.alternativa
                                        ],
                                        [
                                            "Pós-condição",
                                            caso.posCondicao
                                        ]
                                    ]
                                )}

                            </div>

                        ))}

                        <h4>5. Modelo de dados</h4>

                        {modelo.entidades.map(item => (

                            <div
                                key={item.id}
                                className="mb-4"
                            >

                                <h5>
                                    {item.id} — {item.nome}
                                </h5>

                                <p>{item.descricao}</p>

                                {tabela(
                                    [
                                        "Atributo",
                                        "Tipo",
                                        "Chave",
                                        "Obrigatório"
                                    ],

                                    item.atributos.map(a => [
                                        a.nome,
                                        a.tipo,
                                        a.chave || "—",
                                        a.obrigatorio ? "Sim" : "Não"
                                    ])
                                )}

                            </div>

                        ))}

                        <h4>6. Relacionamentos</h4>

                        {tabela(
                            [
                                "Origem",
                                "Cardinalidade",
                                "Destino",
                                "Descrição"
                            ],

                            modelo.relacionamentos.map(item => [

                                obterNome(
                                    modelo.entidades,
                                    item.origem
                                ),

                                item.cardinalidade,

                                obterNome(
                                    modelo.entidades,
                                    item.destino
                                ),

                                item.descricao
                            ])
                        )}

                        <h4>7. Interfaces</h4>

                        {tabela(
                            [
                                "ID",
                                "Nome",
                                "Descrição",
                                "Componentes"
                            ],

                            modelo.interfaces.map(item => [
                                item.id,
                                item.nome,
                                item.descricao,
                                item.componentes
                            ])
                        )}

                        <h4>8. Observações</h4>

                        <p style={{ whiteSpace: "pre-wrap" }}>

                            {modelo.observacoes ||
                                "Sem observações adicionais."}

                        </p>

                    </div>

                </Card.Body>

            </Card>

        </div>
    );
}

export default ExportarModelacao;