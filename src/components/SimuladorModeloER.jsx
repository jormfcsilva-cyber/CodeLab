
import { useState } from "react";
import {
    Card,
    Row,
    Col,
    Button,
    Alert,
    Badge
} from "react-bootstrap";

import {
    FaSitemap,
    FaDatabase,
    FaRedo
} from "react-icons/fa";

const cenarios = [
    {
        id: 1,
        titulo: "Um para um",
        cardinalidade: "1:1",
        entidadeA: "UTILIZADOR",
        atributosA: [
            "id_utilizador",
            "nome",
            "email"
        ],
        entidadeB: "PERFIL",
        atributosB: [
            "id_perfil",
            "fotografia",
            "biografia"
        ],
        relacionamento: "possui",
        cardinalidadeA: "1",
        cardinalidadeB: "1",
        descricao:
            "Neste exemplo, cada utilizador possui exatamente um perfil e cada perfil pertence a um único utilizador.",
        aplicacao:
            "Gestão de utilizadores e respetivos perfis."
    },
    {
        id: 2,
        titulo: "Um para muitos",
        cardinalidade: "1:N",
        entidadeA: "CLIENTE",
        atributosA: [
            "id_cliente",
            "nome",
            "email"
        ],
        entidadeB: "ENCOMENDA",
        atributosB: [
            "id_encomenda",
            "data",
            "estado"
        ],
        relacionamento: "efetua",
        cardinalidadeA: "1",
        cardinalidadeB: "N",
        descricao:
            "Um cliente pode efetuar várias encomendas. Cada encomenda pertence a um único cliente.",
        aplicacao:
            "Gestão de clientes e encomendas numa loja online."
    },
    {
        id: 3,
        titulo: "Muitos para muitos",
        cardinalidade: "N:M",
        entidadeA: "ENCOMENDA",
        atributosA: [
            "id_encomenda",
            "data",
            "estado"
        ],
        entidadeB: "PRODUTO",
        atributosB: [
            "id_produto",
            "designacao",
            "preco",
            "stock"
        ],
        relacionamento: "contém",
        cardinalidadeA: "N",
        cardinalidadeB: "M",
        descricao:
            "Uma encomenda pode conter vários produtos e um produto pode integrar várias encomendas.",
        aplicacao:
            "Gestão dos produtos incluídos nas encomendas."
    }
];

function SimuladorModeloER() {

    const [cenario, setCenario] = useState(cenarios[1]);

    function desenharEntidade(x, nome, atributos) {
        return (
            <g>
                <rect
                    x={x}
                    y="30"
                    width="210"
                    height="190"
                    rx="8"
                    fill="#edf5ef"
                    stroke="#247650"
                    strokeWidth="2"
                />

                <rect
                    x={x}
                    y="30"
                    width="210"
                    height="42"
                    rx="8"
                    fill="#18543e"
                />

                <text
                    x={x + 105}
                    y="57"
                    textAnchor="middle"
                    fill="white"
                    fontSize="16"
                    fontWeight="bold"
                >
                    {nome}
                </text>

                {atributos.map((atributo, index) => (
                    <text
                        key={atributo}
                        x={x + 18}
                        y={98 + index * 30}
                        fontSize="15"
                        fill="#18543e"
                        fontWeight={index === 0 ? "bold" : "normal"}
                        textDecoration={index === 0 ? "underline" : "none"}
                    >
                        {atributo}
                    </text>
                ))}
            </g>
        );
    }

    return (
        <Card className="shadow-sm">
            <Card.Body>

                <h4 className="text-success mb-3">
                    <FaSitemap className="me-2" />
                    Simulador de relacionamentos ER
                </h4>

                <p>
                    Seleciona uma cardinalidade e observa
                    o relacionamento entre as entidades.
                </p>

                <Row className="g-3 mb-4">
                    {cenarios.map(item => (
                        <Col md={4} key={item.id}>
                            <Button
                                variant={
                                    cenario.id === item.id
                                        ? "success"
                                        : "outline-success"
                                }
                                className="w-100 py-3"
                                onClick={() => setCenario(item)}
                            >
                                <strong>{item.cardinalidade}</strong>
                                <br />
                                {item.titulo}
                            </Button>
                        </Col>
                    ))}
                </Row>

                <div className="border rounded bg-light p-3 mb-3 overflow-auto">

                    <svg
                        viewBox="0 0 800 250"
                        role="img"
                        aria-label={`Modelo ER ${cenario.cardinalidade}: ${cenario.entidadeA} ${cenario.relacionamento} ${cenario.entidadeB}`}
                        style={{
                            width: "100%",
                            minWidth: "550px"
                        }}
                    >

                        {desenharEntidade(
                            20,
                            cenario.entidadeA,
                            cenario.atributosA
                        )}

                        {desenharEntidade(
                            570,
                            cenario.entidadeB,
                            cenario.atributosB
                        )}

                        <line
                            x1="230"
                            y1="125"
                            x2="570"
                            y2="125"
                            stroke="#247650"
                            strokeWidth="2"
                        />

                        <polygon
                            points="400,85 490,125 400,165 310,125"
                            fill="#d1e7dd"
                            stroke="#247650"
                            strokeWidth="2"
                        />

                        <text
                            x="400"
                            y="131"
                            textAnchor="middle"
                            fontSize="16"
                            fill="#18543e"
                            fontWeight="bold"
                        >
                            {cenario.relacionamento}
                        </text>

                        <text
                            x="255"
                            y="113"
                            fontSize="20"
                            fontWeight="bold"
                            fill="#18543e"
                        >
                            {cenario.cardinalidadeA}
                        </text>

                        <text
                            x="540"
                            y="113"
                            fontSize="20"
                            fontWeight="bold"
                            fill="#18543e"
                        >
                            {cenario.cardinalidadeB}
                        </text>

                    </svg>

                </div>

                <p className="text-muted small">
                    Os atributos sublinhados representam
                    os identificadores das entidades.
                </p>

                <Alert variant="success">

                    <h5>
                        Relacionamento{" "}
                        <Badge bg="success">
                            {cenario.cardinalidade}
                        </Badge>
                    </h5>

                    <p className="mb-0">
                        {cenario.descricao}
                    </p>

                </Alert>

                <Alert variant="info">
                    <FaDatabase className="me-2" />
                    <strong>Aplicação prática: </strong>
                    {cenario.aplicacao}
                </Alert>

                {cenario.id === 3 && (
                    <Alert variant="warning">
                        <strong>Atenção:</strong> ao transformar
                        um relacionamento N:M num modelo
                        relacional, será criada uma tabela
                        associativa.

                        Vamos estudar essa transformação
                        no próximo tema.
                    </Alert>
                )}

                <Button
                    variant="outline-secondary"
                    onClick={() => setCenario(cenarios[1])}
                >
                    <FaRedo className="me-2" />
                    Reiniciar simulador
                </Button>

            </Card.Body>
        </Card>
    );
}

export default SimuladorModeloER;
