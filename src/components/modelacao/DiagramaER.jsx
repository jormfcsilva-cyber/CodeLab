import { useRef } from "react";

import {
    Alert,
    Button,
    Card
} from "react-bootstrap";

import {
    FaProjectDiagram,
    FaDownload
} from "react-icons/fa";

function DiagramaER({ modelo }) {

    const svgRef = useRef(null);

    const { entidades, relacionamentos } = modelo;

    if (!entidades.length) {
        return (
            <Alert variant="info">
                Adiciona entidades para gerar o
                diagrama Entidade-Relacionamento.
            </Alert>
        );
    }

    const larguraEntidade = 320;
    const alturaCabecalho = 36;
    const alturaAtributo = 26;

    const margem = 40;
    const espacoHorizontal = 140;
    const espacoVertical = 100;

    const colunas = Math.min(2, entidades.length);

    const maxAtributos = Math.max(
        1,
        ...entidades.map(
            item => item.atributos.length
        )
    );

    const alturaMaxima =
        alturaCabecalho +
        maxAtributos * alturaAtributo +
        12;

    const linhas = Math.ceil(
        entidades.length / colunas
    );

    const largura =
        margem * 2 +
        colunas * larguraEntidade +
        (colunas - 1) * espacoHorizontal;

    const altura =
        margem * 2 +
        linhas * alturaMaxima +
        (linhas - 1) * espacoVertical;

    const posicoes = entidades.map(
        (entidade, indice) => ({

            ...entidade,

            x:
                margem +
                (indice % colunas) *
                (
                    larguraEntidade +
                    espacoHorizontal
                ),

            y:
                margem +
                Math.floor(indice / colunas) *
                (
                    alturaMaxima +
                    espacoVertical
                ),

            altura:
                alturaCabecalho +
                entidade.atributos.length *
                alturaAtributo +
                12
        })
    );

    function obterLigacao(origem, destino) {

        const centroOrigemX =
            origem.x + larguraEntidade / 2;

        const centroDestinoX =
            destino.x + larguraEntidade / 2;

        const centroOrigemY =
            origem.y + origem.altura / 2;

        const centroDestinoY =
            destino.y + destino.altura / 2;

        if (origem.y === destino.y) {

            const direita = destino.x > origem.x;

            return {
                x1: direita
                    ? origem.x + larguraEntidade
                    : origem.x,

                y1: centroOrigemY,

                x2: direita
                    ? destino.x
                    : destino.x + larguraEntidade,

                y2: centroDestinoY,

                horizontal: true
            };
        }

        const abaixo = destino.y > origem.y;

        return {
            x1: centroOrigemX,

            y1: abaixo
                ? origem.y + origem.altura
                : origem.y,

            x2: centroDestinoX,

            y2: abaixo
                ? destino.y
                : destino.y + destino.altura,

            horizontal: false
        };
    }

    function exportarSVG() {

        if (!svgRef.current) {
            return;
        }

        const copia =
            svgRef.current.cloneNode(true);

        copia.setAttribute(
            "xmlns",
            "http://www.w3.org/2000/svg"
        );

        copia.setAttribute("width", largura);
        copia.setAttribute("height", altura);

        const conteudo =
            new XMLSerializer()
                .serializeToString(copia);

        const ficheiro = new Blob(
            [conteudo],
            {
                type: "image/svg+xml;charset=utf-8"
            }
        );

        const url = URL.createObjectURL(ficheiro);

        const link = document.createElement("a");

        const nome = (
            modelo.projeto || "CodeLab"
        ).replace(/[^\p{L}\p{N}_-]+/gu, "-");

        link.href = url;

        link.download =
            `Diagrama-ER-${nome}.svg`;

        document.body.appendChild(link);

        link.click();

        link.remove();

        setTimeout(
            () => URL.revokeObjectURL(url),
            1000
        );
    }

    function abreviar(texto, limite) {

        const valor = String(texto ?? "");

        return valor.length > limite
            ? valor.slice(0, limite - 1) + "…"
            : valor;
    }

    return (
        <div>

            <h5 className="text-success">

                <FaProjectDiagram className="me-2" />

                Diagrama Entidade-Relacionamento

            </h5>

            <p className="text-muted">

                Representação automática do modelo
                de dados do projeto.

            </p>

            <Card className="mb-3">

                <Card.Header>

                    <strong>
                        {modelo.projeto || "Novo projeto"}
                    </strong>

                </Card.Header>

                <Card.Body>

                    <div style={{ overflowX: "auto" }}>

                        <svg
                            ref={svgRef}
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox={`0 0 ${largura} ${altura}`}
                            width="100%"
                            style={{ minWidth: largura }}
                            fontFamily="Arial, sans-serif"
                            role="img"
                            aria-label="Diagrama Entidade-Relacionamento"
                        >

                            <rect
                                width={largura}
                                height={altura}
                                fill="#ffffff"
                            />

                            {/* Relacionamentos */}

                            {relacionamentos.map(rel => {

                                const origem = posicoes.find(
                                    item =>
                                        item.id === rel.origem
                                );

                                const destino = posicoes.find(
                                    item =>
                                        item.id === rel.destino
                                );

                                if (!origem || !destino) {
                                    return null;
                                }

                                const {
                                    x1, y1, x2, y2,
                                    horizontal
                                } = obterLigacao(
                                    origem,
                                    destino
                                );

                                const meioX = (x1 + x2) / 2;
                                const meioY = (y1 + y2) / 2;

                                const caminho = horizontal

                                    ? `M ${x1} ${y1}
                                       H ${meioX}
                                       V ${y2}
                                       H ${x2}`

                                    : `M ${x1} ${y1}
                                       V ${meioY}
                                       H ${x2}
                                       V ${y2}`;

                                const [cardOrigem, cardDestino] =
                                    rel.cardinalidade.split(":");

                                const sentidoX =
                                    x2 > x1 ? 1 : -1;

                                const sentidoY =
                                    y2 > y1 ? 1 : -1;

                                return (

                                    <g key={rel.id}>

                                        <title>
                                            {rel.descricao}
                                        </title>

                                        <path
                                            d={caminho}
                                            fill="none"
                                            stroke="#247650"
                                            strokeWidth="2"
                                        />

                                        <text
                                            x={
                                                horizontal
                                                    ? x1 + 12 * sentidoX
                                                    : x1 + 12
                                            }
                                            y={
                                                horizontal
                                                    ? y1 - 8
                                                    : y1 + 18 * sentidoY
                                            }
                                            fontSize="13"
                                            fontWeight="bold"
                                            textAnchor="middle"
                                            fill="#18543e"
                                        >
                                            {cardOrigem}
                                        </text>

                                        <text
                                            x={
                                                horizontal
                                                    ? x2 - 12 * sentidoX
                                                    : x2 + 12
                                            }
                                            y={
                                                horizontal
                                                    ? y2 - 8
                                                    : y2 - 18 * sentidoY
                                            }
                                            fontSize="13"
                                            fontWeight="bold"
                                            textAnchor="middle"
                                            fill="#18543e"
                                        >
                                            {cardDestino}
                                        </text>

                                    </g>
                                );
                            })}

                            {/* Entidades */}

                            {posicoes.map(entidade => (

                                <g key={entidade.id}>

                                    <rect
                                        x={entidade.x}
                                        y={entidade.y}
                                        width={larguraEntidade}
                                        height={entidade.altura}
                                        rx="7"
                                        fill="#f2f7f4"
                                        stroke="#247650"
                                        strokeWidth="1.5"
                                    />

                                    <rect
                                        x={entidade.x}
                                        y={entidade.y}
                                        width={larguraEntidade}
                                        height={alturaCabecalho}
                                        rx="5"
                                        fill="#18543e"
                                    />

                                    <text
                                        x={
                                            entidade.x +
                                            larguraEntidade / 2
                                        }
                                        y={entidade.y + 23}
                                        textAnchor="middle"
                                        fontSize="15"
                                        fontWeight="bold"
                                        fill="#ffffff"
                                    >
                                        <title>
                                            {entidade.nome}
                                        </title>

                                        {abreviar(
                                            entidade.nome,
                                            30
                                        )}
                                    </text>

                                    {entidade.atributos.map(
                                        (atributo, indice) => {

                                            const y =
                                                entidade.y +
                                                alturaCabecalho +
                                                indice *
                                                alturaAtributo;

                                            return (

                                                <g key={indice}>

                                                    <title>
                                                        {atributo.nome}
                                                        {" — "}
                                                        {atributo.tipo}
                                                    </title>

                                                    <line
                                                        x1={entidade.x}
                                                        y1={y}
                                                        x2={
                                                            entidade.x +
                                                            larguraEntidade
                                                        }
                                                        y2={y}
                                                        stroke="#d4e4da"
                                                    />

                                                    <text
                                                        x={entidade.x + 12}
                                                        y={y + 18}
                                                        fontSize="12"
                                                        fontWeight="bold"
                                                        fill="#247650"
                                                    >
                                                        {atributo.chave || ""}
                                                    </text>

                                                    <text
                                                        x={entidade.x + 48}
                                                        y={y + 18}
                                                        fontSize="12"
                                                        fill="#263b32"
                                                    >
                                                        {abreviar(
                                                            atributo.nome,
                                                            18
                                                        )}
                                                    </text>

                                                    <text
                                                        x={
                                                            entidade.x +
                                                            larguraEntidade -
                                                            12
                                                        }
                                                        y={y + 18}
                                                        textAnchor="end"
                                                        fontSize="11"
                                                        fill="#52665a"
                                                    >
                                                        {abreviar(
                                                            atributo.tipo,
                                                            18
                                                        )}
                                                    </text>

                                                </g>
                                            );
                                        }
                                    )}

                                </g>
                            ))}

                        </svg>

                    </div>

                </Card.Body>

            </Card>

            <div className="d-flex flex-wrap gap-3 mb-3">

                <span>
                    <strong>PK</strong> — Chave primária
                </span>

                <span>
                    <strong>FK</strong> — Chave estrangeira
                </span>

                <span>
                    <strong>UK</strong> — Chave única
                </span>

            </div>

            <p className="text-muted">

                {entidades.length} entidades
                {" | "}
                {relacionamentos.length} relacionamentos

            </p>

            <Button
                variant="outline-success"
                onClick={exportarSVG}
            >
                <FaDownload className="me-2" />
                Exportar diagrama SVG
            </Button>

            <Alert variant="light" className="border mt-3">

                O formato SVG permite redimensionar
                o diagrama sem perder qualidade.
                Podes inseri-lo no relatório da PAP
                utilizando o Microsoft Word.

            </Alert>

        </div>
    );
}

export default DiagramaER;