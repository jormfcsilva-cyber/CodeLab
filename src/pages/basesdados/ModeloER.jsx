
import {
    Container,
    Card,
    Row,
    Col,
    Table,
    Alert,
    Button
} from "react-bootstrap";

import {
    FaSitemap,
    FaDatabase,
    FaKey,
    FaLink,
    FaArrowLeft,
    FaLaptopCode,
    FaShoppingCart
} from "react-icons/fa";

import { Link } from "react-router-dom";

import SimuladorModeloER
    from "../../components/SimuladorModeloER";

import Questionario
    from "../../components/Questionario";

import questionarioModeloER
    from "../../data/questionarioModeloER";


function DiagramaCodeLabShop() {

    const entidades = [
        {
            x: 10,
            nome: "CLIENTE",
            atributos: [
                "id_cliente",
                "nome",
                "email",
                "telefone"
            ]
        },
        {
            x: 390,
            nome: "ENCOMENDA",
            atributos: [
                "id_encomenda",
                "data",
                "estado"
            ]
        },
        {
            x: 770,
            nome: "PRODUTO",
            atributos: [
                "id_produto",
                "designacao",
                "preco",
                "stock"
            ]
        }
    ];

    return (
        <div className="border rounded bg-light p-3 overflow-auto">

            <svg
                viewBox="0 0 960 250"
                role="img"
                aria-label="Modelo conceptual do CodeLab Shop"
                style={{
                    width: "100%",
                    minWidth: "750px"
                }}
            >

                {entidades.map(entidade => (
                    <g key={entidade.nome}>

                        <rect
                            x={entidade.x}
                            y="30"
                            width="180"
                            height="190"
                            rx="8"
                            fill="#edf5ef"
                            stroke="#247650"
                            strokeWidth="2"
                        />

                        <rect
                            x={entidade.x}
                            y="30"
                            width="180"
                            height="40"
                            rx="8"
                            fill="#18543e"
                        />

                        <text
                            x={entidade.x + 90}
                            y="56"
                            textAnchor="middle"
                            fontSize="16"
                            fontWeight="bold"
                            fill="white"
                        >
                            {entidade.nome}
                        </text>

                        {entidade.atributos.map(
                            (atributo, index) => (
                                <text
                                    key={atributo}
                                    x={entidade.x + 15}
                                    y={98 + index * 30}
                                    fontSize="15"
                                    fill="#18543e"
                                    fontWeight={
                                        index === 0
                                            ? "bold"
                                            : "normal"
                                    }
                                    textDecoration={
                                        index === 0
                                            ? "underline"
                                            : "none"
                                    }
                                >
                                    {atributo}
                                </text>
                            )
                        )}

                    </g>
                ))}

                {/* Cliente - Encomenda */}

                <line
                    x1="190"
                    y1="125"
                    x2="390"
                    y2="125"
                    stroke="#247650"
                    strokeWidth="2"
                />

                <polygon
                    points="290,85 350,125 290,165 230,125"
                    fill="#d1e7dd"
                    stroke="#247650"
                    strokeWidth="2"
                />

                <text
                    x="290"
                    y="130"
                    textAnchor="middle"
                    fontSize="15"
                    fill="#18543e"
                >
                    efetua
                </text>

                <text
                    x="200"
                    y="112"
                    fontWeight="bold"
                    fill="#18543e"
                >
                    1
                </text>

                <text
                    x="370"
                    y="112"
                    fontWeight="bold"
                    fill="#18543e"
                >
                    N
                </text>

                {/* Encomenda - Produto */}

                <line
                    x1="570"
                    y1="125"
                    x2="770"
                    y2="125"
                    stroke="#247650"
                    strokeWidth="2"
                />

                <polygon
                    points="670,85 730,125 670,165 610,125"
                    fill="#d1e7dd"
                    stroke="#247650"
                    strokeWidth="2"
                />

                <text
                    x="670"
                    y="130"
                    textAnchor="middle"
                    fontSize="15"
                    fill="#18543e"
                >
                    contém
                </text>

                <text
                    x="580"
                    y="112"
                    fontWeight="bold"
                    fill="#18543e"
                >
                    N
                </text>

                <text
                    x="750"
                    y="112"
                    fontWeight="bold"
                    fill="#18543e"
                >
                    M
                </text>

            </svg>

            <p className="text-center text-muted small mb-0">
                Modelo conceptual simplificado do CodeLab Shop.
                Os atributos sublinhados são identificadores.
            </p>

        </div>
    );
}


function ModeloER() {

    return (
        <Container className="py-4">

            {/* Cabeçalho */}

            <div className="text-center mb-4">

                <FaSitemap
                    size={60}
                    color="#247650"
                />

                <h1 className="titulo-principal mt-3">
                    Modelo Entidade-Relacionamento
                </h1>

                <p className="lead">
                    Entidades, atributos, relacionamentos
                    e cardinalidades.
                </p>

            </div>


            {/* 1. Aprender */}

            <Card className="shadow-sm mb-4">
                <Card.Body>

                    <h2 className="text-success mb-4">
                        1. Aprender
                    </h2>

                    <h4>O que é o Modelo ER?</h4>

                    <p>
                        O Modelo Entidade-Relacionamento
                        (Modelo ER) é um modelo conceptual
                        utilizado para representar os dados
                        de um sistema e os relacionamentos
                        existentes entre esses dados.
                    </p>

                    <p>
                        É elaborado antes da implementação
                        da base de dados e permite compreender
                        a estrutura da informação,
                        independentemente do SGBD utilizado.
                    </p>

                    <Row className="g-3 my-3">

                        <Col md={6}>
                            <Card className="h-100 bg-light">
                                <Card.Body>

                                    <h5 className="text-success">
                                        <FaDatabase className="me-2" />
                                        Entidades
                                    </h5>

                                    <p>
                                        Objetos ou conceitos
                                        relevantes sobre os quais
                                        pretendemos guardar dados.
                                    </p>

                                    <strong>Exemplos:</strong>

                                    <ul>
                                        <li>Cliente</li>
                                        <li>Produto</li>
                                        <li>Aluno</li>
                                        <li>Encomenda</li>
                                    </ul>

                                </Card.Body>
                            </Card>
                        </Col>

                        <Col md={6}>
                            <Card className="h-100 bg-light">
                                <Card.Body>

                                    <h5 className="text-success">
                                        Atributos
                                    </h5>

                                    <p>
                                        Características que
                                        descrevem uma entidade.
                                    </p>

                                    <strong>Entidade Cliente:</strong>

                                    <ul>
                                        <li>Nome</li>
                                        <li>Email</li>
                                        <li>Telefone</li>
                                        <li>Morada</li>
                                    </ul>

                                </Card.Body>
                            </Card>
                        </Col>

                        <Col md={6}>
                            <Card className="h-100 bg-light">
                                <Card.Body>

                                    <h5 className="text-success">
                                        <FaKey className="me-2" />
                                        Identificadores
                                    </h5>

                                    <p>
                                        Atributos, ou conjuntos
                                        de atributos, que permitem
                                        identificar univocamente
                                        cada ocorrência de uma
                                        entidade.
                                    </p>

                                    <strong>Exemplos:</strong>

                                    <ul>
                                        <li>id_cliente</li>
                                        <li>id_produto</li>
                                        <li>numero_aluno</li>
                                    </ul>

                                </Card.Body>
                            </Card>
                        </Col>

                        <Col md={6}>
                            <Card className="h-100 bg-light">
                                <Card.Body>

                                    <h5 className="text-success">
                                        <FaLink className="me-2" />
                                        Relacionamentos
                                    </h5>

                                    <p>
                                        Associações existentes
                                        entre entidades.
                                    </p>

                                    <strong>Exemplos:</strong>

                                    <ul>
                                        <li>
                                            Cliente efetua Encomenda
                                        </li>
                                        <li>
                                            Aluno frequenta Curso
                                        </li>
                                        <li>
                                            Professor leciona Disciplina
                                        </li>
                                    </ul>

                                </Card.Body>
                            </Card>
                        </Col>

                    </Row>


                    {/* Representação gráfica */}

                    <h4 className="mt-4">
                        Representação gráfica
                    </h4>

                    <p>
                        Existem diferentes notações para
                        representar modelos ER. Na notação
                        clássica de Chen são utilizados
                        os seguintes símbolos:
                    </p>

                    <div className="border rounded bg-light p-3 mb-4 overflow-auto">

                        <svg
                            viewBox="0 0 760 150"
                            role="img"
                            aria-label="Símbolos da notação de Chen"
                            style={{
                                width: "100%",
                                minWidth: "500px"
                            }}
                        >

                            <rect
                                x="30"
                                y="30"
                                width="180"
                                height="60"
                                rx="3"
                                fill="#d1e7dd"
                                stroke="#247650"
                                strokeWidth="2"
                            />

                            <text
                                x="120"
                                y="65"
                                textAnchor="middle"
                                fill="#18543e"
                                fontWeight="bold"
                            >
                                CLIENTE
                            </text>

                            <text
                                x="120"
                                y="125"
                                textAnchor="middle"
                                fill="#18543e"
                            >
                                Entidade
                            </text>

                            <ellipse
                                cx="380"
                                cy="60"
                                rx="90"
                                ry="35"
                                fill="#d1e7dd"
                                stroke="#247650"
                                strokeWidth="2"
                            />

                            <text
                                x="380"
                                y="65"
                                textAnchor="middle"
                                fill="#18543e"
                            >
                                nome
                            </text>

                            <text
                                x="380"
                                y="125"
                                textAnchor="middle"
                                fill="#18543e"
                            >
                                Atributo
                            </text>

                            <polygon
                                points="640,20 730,60 640,100 550,60"
                                fill="#d1e7dd"
                                stroke="#247650"
                                strokeWidth="2"
                            />

                            <text
                                x="640"
                                y="65"
                                textAnchor="middle"
                                fill="#18543e"
                            >
                                efetua
                            </text>

                            <text
                                x="640"
                                y="125"
                                textAnchor="middle"
                                fill="#18543e"
                            >
                                Relacionamento
                            </text>

                        </svg>

                    </div>

                    <Alert variant="info">
                        Nos diagramas seguintes utilizamos
                        uma representação simplificada,
                        colocando os atributos dentro
                        dos retângulos das entidades.
                    </Alert>


                    {/* Cardinalidades */}

                    <h4 className="mt-4">
                        Cardinalidades
                    </h4>

                    <p>
                        A cardinalidade indica quantas
                        ocorrências de uma entidade podem
                        estar associadas a ocorrências
                        de outra entidade.
                    </p>

                    <Table striped bordered responsive>

                        <thead className="table-success">
                            <tr>
                                <th>Cardinalidade</th>
                                <th>Designação</th>
                                <th>Exemplo</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td><strong>1:1</strong></td>
                                <td>Um para um</td>
                                <td>Utilizador — Perfil</td>
                            </tr>
                            <tr>
                                <td><strong>1:N</strong></td>
                                <td>Um para muitos</td>
                                <td>Cliente — Encomenda</td>
                            </tr>
                            <tr>
                                <td><strong>N:M</strong></td>
                                <td>Muitos para muitos</td>
                                <td>Encomenda — Produto</td>
                            </tr>
                        </tbody>

                    </Table>


                    <h4 className="mt-4">
                        Cardinalidade mínima e máxima
                    </h4>

                    <p>
                        Para representar as regras do
                        sistema com maior rigor, podemos
                        indicar o número mínimo e máximo
                        de participações no relacionamento.
                    </p>

                    <Table striped bordered responsive>

                        <thead className="table-success">
                            <tr>
                                <th>Notação</th>
                                <th>Significado</th>
                                <th>Participação</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td>(0,1)</td>
                                <td>Zero ou uma ocorrência</td>
                                <td>Facultativa</td>
                            </tr>
                            <tr>
                                <td>(1,1)</td>
                                <td>Exatamente uma ocorrência</td>
                                <td>Obrigatória</td>
                            </tr>
                            <tr>
                                <td>(0,N)</td>
                                <td>Zero ou várias ocorrências</td>
                                <td>Facultativa</td>
                            </tr>
                            <tr>
                                <td>(1,N)</td>
                                <td>Uma ou várias ocorrências</td>
                                <td>Obrigatória</td>
                            </tr>
                        </tbody>

                    </Table>

                    <Alert variant="success">

                        <strong>Exemplo:</strong>

                        <p className="mt-2 mb-1">
                            Um cliente pode existir sem
                            efetuar qualquer encomenda.
                            Participação do cliente: (0,N).
                        </p>

                        <p className="mb-0">
                            Cada encomenda deve pertencer
                            a exatamente um cliente.
                            Participação da encomenda: (1,1).
                        </p>

                    </Alert>

                </Card.Body>
            </Card>


            {/* 2. Compreender */}

            <Card className="shadow-sm mb-4">
                <Card.Body>

                    <h2 className="text-success mb-4">
                        2. Compreender
                    </h2>

                    <h4>
                        <FaShoppingCart
                            className="text-success me-2"
                        />
                        Caso de estudo — CodeLab Shop
                    </h4>

                    <p>
                        Pretendemos desenvolver uma loja
                        online que permita gerir clientes,
                        produtos e encomendas.
                    </p>

                    <h5>Requisitos do sistema</h5>

                    <ul>
                        <li>
                            Cada cliente possui um
                            identificador único.
                        </li>
                        <li>
                            Um cliente pode efetuar
                            várias encomendas.
                        </li>
                        <li>
                            Cada encomenda pertence
                            a um único cliente.
                        </li>
                        <li>
                            Uma encomenda contém
                            um ou vários produtos.
                        </li>
                        <li>
                            Um produto pode integrar
                            várias encomendas.
                        </li>
                    </ul>

                    <DiagramaCodeLabShop />

                    <h5 className="mt-4">
                        Análise dos relacionamentos
                    </h5>

                    <Table striped bordered responsive>

                        <thead className="table-success">
                            <tr>
                                <th>Entidades</th>
                                <th>Relacionamento</th>
                                <th>Cardinalidade máxima</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td>Cliente — Encomenda</td>
                                <td>efetua</td>
                                <td>1:N</td>
                            </tr>
                            <tr>
                                <td>Encomenda — Produto</td>
                                <td>contém</td>
                                <td>N:M</td>
                            </tr>
                        </tbody>

                    </Table>

                    <Alert variant="warning">
                        O relacionamento entre Encomenda
                        e Produto pode possuir atributos
                        próprios, como quantidade e
                        preço unitário no momento da compra.
                    </Alert>

                    <Alert variant="info" className="mb-0">
                        No próximo tema vamos transformar
                        este modelo conceptual num modelo
                        relacional, introduzindo tabelas,
                        chaves primárias, chaves estrangeiras
                        e tabelas associativas.
                    </Alert>

                </Card.Body>
            </Card>


            {/* 3. Experimentar */}

            <Card className="shadow-sm mb-4">
                <Card.Body>

                    <h2 className="text-success mb-4">
                        3. Experimentar
                    </h2>

                    <p>
                        Utiliza o simulador para explorar
                        diferentes tipos de relacionamentos.
                    </p>

                    <ol>
                        <li>
                            Seleciona o relacionamento 1:1.
                        </li>
                        <li>
                            Identifica as entidades
                            e os seus atributos.
                        </li>
                        <li>
                            Seleciona o relacionamento 1:N.
                        </li>
                        <li>
                            Analisa a ligação entre
                            Cliente e Encomenda.
                        </li>
                        <li>
                            Seleciona o relacionamento N:M.
                        </li>
                        <li>
                            Reflete sobre a ligação entre
                            Encomenda e Produto.
                        </li>
                    </ol>

                    <SimuladorModeloER />

                    <Alert variant="info" className="mt-3 mb-0">
                        <strong>Nota técnica:</strong> o simulador
                        utiliza o hook useState do React
                        e elementos SVG para representar
                        dinamicamente os modelos ER.
                        Não necessita de ligação a um SGBD.
                    </Alert>

                </Card.Body>
            </Card>


            {/* Aplicação à PAP */}

            <Card className="shadow-sm mb-4">
                <Card.Body>

                    <h2 className="text-success mb-4">
                        <FaLaptopCode className="me-2" />
                        Aplicação à PAP
                    </h2>

                    <p>
                        Antes de implementar uma base
                        de dados, deves identificar as
                        entidades do teu projeto e
                        estabelecer os relacionamentos
                        entre elas.
                    </p>

                    <Table striped bordered responsive>

                        <thead className="table-success">
                            <tr>
                                <th>Projeto PAP</th>
                                <th>Entidades</th>
                                <th>Relacionamento</th>
                                <th>Cardinalidade máxima</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td>Loja online</td>
                                <td>Cliente — Encomenda</td>
                                <td>efetua</td>
                                <td>1:N</td>
                            </tr>
                            <tr>
                                <td>Gestão escolar</td>
                                <td>Aluno — Disciplina</td>
                                <td>frequenta</td>
                                <td>N:M</td>
                            </tr>
                            <tr>
                                <td>Biblioteca</td>
                                <td>Leitor — Empréstimo</td>
                                <td>realiza</td>
                                <td>1:N</td>
                            </tr>
                            <tr>
                                <td>Gestão de reservas</td>
                                <td>Cliente — Reserva</td>
                                <td>efetua</td>
                                <td>1:N</td>
                            </tr>
                            <tr>
                                <td>Jogo</td>
                                <td>Jogador — Partida</td>
                                <td>participa</td>
                                <td>N:M</td>
                            </tr>
                            <tr>
                                <td>Gestão de oficina</td>
                                <td>Veículo — Reparação</td>
                                <td>recebe</td>
                                <td>1:N</td>
                            </tr>
                        </tbody>

                    </Table>

                    <Alert variant="success" className="mt-4">

                        <h5>
                            Reflete sobre o teu projeto PAP
                        </h5>

                        <ol className="mb-0">
                            <li>
                                Quais são as principais
                                entidades do teu projeto?
                            </li>
                            <li>
                                Que atributos caracterizam
                                cada entidade?
                            </li>
                            <li>
                                Como identificas cada
                                ocorrência de uma entidade?
                            </li>
                            <li>
                                Que relacionamentos existem
                                entre as entidades?
                            </li>
                            <li>
                                Quais são as cardinalidades
                                mínimas e máximas?
                            </li>
                            <li>
                                Existem relacionamentos N:M?
                            </li>
                            <li>
                                Consegues desenhar o Modelo ER
                                da tua base de dados?
                            </li>
                        </ol>

                    </Alert>

                </Card.Body>
            </Card>


            {/* 4. Avaliar conhecimentos */}

            <Questionario
                titulo="4. Avaliar conhecimentos"
                perguntas={questionarioModeloER}
                tema="Modelo Entidade-Relacionamento"
            />


            {/* Navegação */}

            <Button
                as={Link}
                to="/bases-dados"
                variant="outline-success"
                className="mt-3"
            >
                <FaArrowLeft className="me-2" />
                Voltar às Bases de dados
            </Button>

        </Container>
    );
}

export default ModeloER;
