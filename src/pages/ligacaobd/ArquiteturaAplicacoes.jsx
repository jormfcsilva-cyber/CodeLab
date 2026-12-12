import {
    Container,
    Card,
    Row,
    Col,
    Alert,
    Table,
    Button
} from "react-bootstrap";

import {
    FaNetworkWired,
    FaDesktop,
    FaServer,
    FaDatabase,
    FaArrowLeft,
    FaLaptopCode,
    FaExchangeAlt
} from "react-icons/fa";

import { Link } from "react-router-dom";

import SimuladorArquitetura
    from "../../components/SimuladorArquitetura";

import Questionario
    from "../../components/Questionario";

import questionarioArquitetura
    from "../../data/questionarioArquitetura";

function DiagramaArquitetura() {

    return (

        <div className="overflow-auto">

            <svg
                viewBox="0 0 820 280"
                style={{
                    width: "100%",
                    minWidth: "650px",
                    maxWidth: "950px",
                    display: "block",
                    margin: "auto"
                }}
                role="img"
                aria-label="Arquitetura em três camadas: frontend, backend e base de dados"
            >

                <defs>

                    <marker
                        id="setaArquitetura"
                        markerWidth="8"
                        markerHeight="8"
                        refX="7"
                        refY="4"
                        orient="auto-start-reverse"
                    >
                        <path
                            d="M0,0 L8,4 L0,8 Z"
                            fill="#247650"
                        />
                    </marker>

                </defs>

                <text
                    x="410"
                    y="25"
                    textAnchor="middle"
                    fontSize="18"
                    fontWeight="bold"
                    fill="#19543f"
                >
                    Arquitetura em três camadas
                </text>

                {/* Frontend */}

                <rect
                    x="10"
                    y="65"
                    width="210"
                    height="155"
                    rx="10"
                    fill="#e1f0e7"
                    stroke="#247650"
                    strokeWidth="2"
                />

                <g
                    textAnchor="middle"
                    fill="#19543f"
                >

                    <text x="115" y="95" fontSize="18" fontWeight="bold">
                        Frontend
                    </text>

                    <text x="115" y="125" fontSize="15">
                        Apresentação
                    </text>

                    <text x="115" y="155" fontSize="14">
                        React JS
                    </text>

                    <text x="115" y="185" fontSize="13">
                        HTML · CSS · JavaScript
                    </text>

                </g>

                {/* Backend */}

                <rect
                    x="305"
                    y="65"
                    width="210"
                    height="155"
                    rx="10"
                    fill="#19543f"
                />

                <g
                    textAnchor="middle"
                    fill="#ffffff"
                >

                    <text x="410" y="95" fontSize="18" fontWeight="bold">
                        Backend
                    </text>

                    <text x="410" y="125" fontSize="15">
                        Lógica da aplicação
                    </text>

                    <text x="410" y="155" fontSize="14">
                        Node.js · Express
                    </text>

                    <text x="410" y="185" fontSize="13">
                        REST API
                    </text>

                </g>

                {/* Base de dados */}

                <rect
                    x="600"
                    y="65"
                    width="210"
                    height="155"
                    rx="10"
                    fill="#e1f0e7"
                    stroke="#247650"
                    strokeWidth="2"
                />

                <g
                    textAnchor="middle"
                    fill="#19543f"
                >

                    <text x="705" y="95" fontSize="18" fontWeight="bold">
                        Base de dados
                    </text>

                    <text x="705" y="125" fontSize="15">
                        Persistência
                    </text>

                    <text x="705" y="155" fontSize="14">
                        MySQL · MariaDB
                    </text>

                    <text x="705" y="185" fontSize="13">
                        Tabelas · Registos · SQL
                    </text>

                </g>

                {/* Comunicação */}

                <g
                    stroke="#247650"
                    strokeWidth="2"
                    markerEnd="url(#setaArquitetura)"
                >

                    <line x1="225" y1="125" x2="298" y2="125" />

                    <line x1="298" y1="165" x2="225" y2="165" />

                    <line x1="520" y1="125" x2="593" y2="125" />

                    <line x1="593" y1="165" x2="520" y2="165" />

                </g>

                <g
                    textAnchor="middle"
                    fontSize="12"
                    fill="#19543f"
                >

                    <text x="262" y="115">HTTP</text>

                    <text x="262" y="185">JSON</text>

                    <text x="557" y="115">SQL</text>

                    <text x="557" y="185">Dados</text>

                </g>

                <text
                    x="410"
                    y="255"
                    textAnchor="middle"
                    fontSize="14"
                    fill="#19543f"
                >
                    Separação de responsabilidades e comunicação entre camadas
                </text>

            </svg>

        </div>

    );
}

function ArquiteturaAplicacoes() {

    return (

        <Container className="py-4">

            <div className="text-center mb-4">

                <FaNetworkWired
                    size={60}
                    color="#247650"
                />

                <h1 className="titulo-principal mt-3">
                    Arquitetura das aplicações
                </h1>

                <p className="lead">
                    Frontend, backend, cliente-servidor e bases de dados
                </p>

            </div>

            {/* 1. Aprender */}

            <Card className="shadow-sm mb-4">

                <Card.Body>

                    <h2 className="text-success mb-4">
                        1. Aprender
                    </h2>

                    <h4>
                        O que é a arquitetura de uma aplicação?
                    </h4>

                    <p>
                        A arquitetura de uma aplicação define a forma
                        como os seus componentes estão organizados,
                        as responsabilidades de cada componente
                        e a comunicação entre eles.
                    </p>

                    <h4 className="mt-4">
                        Modelo cliente-servidor
                    </h4>

                    <Row className="g-3 mb-4">

                        <Col md={6}>

                            <Card className="bg-light h-100">

                                <Card.Body>

                                    <h5 className="text-success">
                                        <FaDesktop className="me-2" />
                                        Cliente
                                    </h5>

                                    <p>
                                        Solicita serviços ou recursos
                                        a um servidor.
                                    </p>

                                    <strong>Exemplos:</strong>

                                    <ul>
                                        <li>Navegador Web</li>
                                        <li>Aplicação móvel</li>
                                        <li>Aplicação desktop</li>
                                    </ul>

                                </Card.Body>

                            </Card>

                        </Col>

                        <Col md={6}>

                            <Card className="bg-light h-100">

                                <Card.Body>

                                    <h5 className="text-success">
                                        <FaServer className="me-2" />
                                        Servidor
                                    </h5>

                                    <p>
                                        Recebe pedidos, processa-os
                                        e devolve respostas.
                                    </p>

                                    <strong>Exemplos:</strong>

                                    <ul>
                                        <li>Servidor Web</li>
                                        <li>Servidor de aplicações</li>
                                        <li>Servidor de bases de dados</li>
                                    </ul>

                                </Card.Body>

                            </Card>

                        </Col>

                    </Row>

                    <h4>
                        Arquitetura em duas e três camadas
                    </h4>

                    <Table bordered striped responsive>

                        <thead className="table-success">
                            <tr>
                                <th>Arquitetura</th>
                                <th>Organização</th>
                                <th>Exemplo</th>
                            </tr>
                        </thead>

                        <tbody>

                            <tr>
                                <td>Duas camadas</td>
                                <td>
                                    Cliente e servidor de dados
                                </td>
                                <td>
                                    Aplicação desktop ligada diretamente
                                    a uma base de dados
                                </td>
                            </tr>

                            <tr>
                                <td>Três camadas</td>
                                <td>
                                    Apresentação, lógica e dados
                                </td>
                                <td>
                                    React + Express + MySQL
                                </td>
                            </tr>

                        </tbody>

                    </Table>

                    <DiagramaArquitetura />

                    <h4 className="mt-4">
                        Responsabilidades das três camadas
                    </h4>

                    <Row className="g-3">

                        <Col md={4}>

                            <Card className="h-100 bg-light">

                                <Card.Body>

                                    <h5 className="text-success">
                                        <FaDesktop className="me-2" />
                                        Frontend
                                    </h5>

                                    <ul>
                                        <li>Interface gráfica</li>
                                        <li>Formulários</li>
                                        <li>Interação com o utilizador</li>
                                        <li>Apresentação de resultados</li>
                                    </ul>

                                </Card.Body>

                            </Card>

                        </Col>

                        <Col md={4}>

                            <Card className="h-100 bg-light">

                                <Card.Body>

                                    <h5 className="text-success">
                                        <FaServer className="me-2" />
                                        Backend
                                    </h5>

                                    <ul>
                                        <li>Processamento de pedidos</li>
                                        <li>Regras de negócio</li>
                                        <li>Validação e autenticação</li>
                                        <li>Acesso aos dados</li>
                                    </ul>

                                </Card.Body>

                            </Card>

                        </Col>

                        <Col md={4}>

                            <Card className="h-100 bg-light">

                                <Card.Body>

                                    <h5 className="text-success">
                                        <FaDatabase className="me-2" />
                                        Base de dados
                                    </h5>

                                    <ul>
                                        <li>Armazenamento de dados</li>
                                        <li>Execução de consultas</li>
                                        <li>Integridade dos dados</li>
                                        <li>Persistência da informação</li>
                                    </ul>

                                </Card.Body>

                            </Card>

                        </Col>

                    </Row>

                    <Alert variant="success" className="mt-4">

                        <strong>
                            Separação de responsabilidades:
                        </strong>

                        {" "}cada camada desempenha funções
                        específicas, facilitando a manutenção,
                        a segurança e a evolução da aplicação.

                    </Alert>

                    <h4 className="mt-4">
                        Tecnologias de desenvolvimento
                    </h4>

                    <Table bordered striped responsive>

                        <thead className="table-success">
                            <tr>
                                <th>Camada</th>
                                <th>Tecnologias possíveis</th>
                            </tr>
                        </thead>

                        <tbody>

                            <tr>
                                <td>Frontend</td>
                                <td>
                                    HTML, CSS, JavaScript,
                                    React, Angular, Vue
                                </td>
                            </tr>

                            <tr>
                                <td>Backend</td>
                                <td>
                                    Node.js, Express, PHP,
                                    Python, Java, ASP.NET Core
                                </td>
                            </tr>

                            <tr>
                                <td>Base de dados</td>
                                <td>
                                    MySQL, MariaDB, PostgreSQL,
                                    SQLite, SQL Server
                                </td>
                            </tr>

                            <tr>
                                <td>Comunicação</td>
                                <td>
                                    HTTP, HTTPS, REST API, JSON
                                </td>
                            </tr>

                        </tbody>

                    </Table>

                </Card.Body>

            </Card>

            {/* 2. Compreender */}

            <Card className="shadow-sm mb-4">

                <Card.Body>

                    <h2 className="text-success mb-4">
                        2. Compreender
                    </h2>

                    <h4>
                        CodeLab Shop — Consultar produtos
                    </h4>

                    <p>
                        Imagina que o utilizador pretende consultar
                        os produtos disponíveis numa loja online.
                        O frontend envia um pedido ao backend,
                        que consulta a base de dados e devolve
                        os resultados.
                    </p>

                    <h5 className="mt-4">
                        Frontend — JavaScript
                    </h5>

                    <pre className="bg-dark text-light p-3 rounded">
                        <code>{`async function consultarProdutos() {

    const resposta = await fetch("/api/produtos");

    if (!resposta.ok) {
        throw new Error(
            "Erro ao consultar produtos."
        );
    }

    const produtos = await resposta.json();

    return produtos;
}`}</code>
                    </pre>

                    <p>
                        A função fetch envia um pedido HTTP.
                        A resposta é convertida em objetos JavaScript
                        através do método json().
                    </p>

                    <h5 className="mt-4">
                        Backend — Node.js e Express
                    </h5>

                    <pre className="bg-dark text-light p-3 rounded">
                        <code>{`app.get("/api/produtos", async (req, res) => {

    try {

        const [produtos] = await pool.query(
            "SELECT id, nome, preco FROM Produtos"
        );

        res.status(200).json(produtos);

    } catch (erro) {

        console.error(erro);

        res.status(500).json({
            erro: "Erro interno do servidor."
        });

    }

});`}</code>
                    </pre>

                    <p>
                        O backend recebe o pedido, executa a consulta
                        através de um conector e devolve uma resposta
                        em formato JSON.
                    </p>

                    <h5 className="mt-4">
                        Base de dados — SQL
                    </h5>

                    <pre className="bg-dark text-light p-3 rounded">
                        <code>{`SELECT id, nome, preco
FROM Produtos;`}</code>
                    </pre>

                    <h5 className="mt-4">
                        Resposta JSON
                    </h5>

                    <pre className="bg-dark text-light p-3 rounded">
                        <code>{`[
    {
        "id": 1,
        "nome": "Teclado",
        "preco": 24.90
    },
    {
        "id": 2,
        "nome": "Rato",
        "preco": 14.90
    },
    {
        "id": 3,
        "nome": "Monitor",
        "preco": 149.90
    }
]`}</code>
                    </pre>

                    <Alert variant="info">

                        <FaExchangeAlt className="me-2" />

                        Os dados percorrem as diferentes camadas
                        até serem apresentados ao utilizador.

                    </Alert>

                    <h5 className="mt-4">
                        Códigos de estado HTTP
                    </h5>

                    <Table bordered striped responsive>

                        <thead className="table-success">
                            <tr>
                                <th>Código</th>
                                <th>Estado</th>
                                <th>Significado</th>
                            </tr>
                        </thead>

                        <tbody>

                            <tr>
                                <td>200</td>
                                <td>OK</td>
                                <td>Pedido bem-sucedido</td>
                            </tr>

                            <tr>
                                <td>201</td>
                                <td>Created</td>
                                <td>Recurso criado</td>
                            </tr>

                            <tr>
                                <td>400</td>
                                <td>Bad Request</td>
                                <td>Pedido inválido</td>
                            </tr>

                            <tr>
                                <td>401</td>
                                <td>Unauthorized</td>
                                <td>Autenticação necessária ou inválida</td>
                            </tr>

                            <tr>
                                <td>403</td>
                                <td>Forbidden</td>
                                <td>Acesso não autorizado</td>
                            </tr>

                            <tr>
                                <td>404</td>
                                <td>Not Found</td>
                                <td>Recurso não encontrado</td>
                            </tr>

                            <tr>
                                <td>500</td>
                                <td>Internal Server Error</td>
                                <td>Erro interno do servidor</td>
                            </tr>

                        </tbody>

                    </Table>

                    <Alert variant="warning" className="mb-0">

                        <strong>Importante:</strong> os exemplos
                        apresentados pressupõem um servidor Express
                        configurado, um conector MySQL e uma ligação
                        à base de dados através de pool.
                        Estes excertos não constituem, por si só,
                        uma aplicação Full Stack completa.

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
                        Seleciona um cenário e acompanha cada etapa
                        do processamento de um pedido.
                    </p>

                    <ol>
                        <li>
                            Executa um pedido bem-sucedido.
                        </li>
                        <li>
                            Observa a consulta SQL e a resposta JSON.
                        </li>
                        <li>
                            Simula a consulta de um produto inexistente.
                        </li>
                        <li>
                            Simula uma falha de ligação à base de dados.
                        </li>
                        <li>
                            Compara os resultados apresentados
                            pelo frontend.
                        </li>
                    </ol>

                    <SimuladorArquitetura />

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
                        Antes de iniciar a implementação de um
                        projeto de software, é importante definir
                        a sua arquitetura e as responsabilidades
                        de cada componente.
                    </p>

                    <Table bordered striped responsive>

                        <thead className="table-success">
                            <tr>
                                <th>Projeto PAP</th>
                                <th>Frontend</th>
                                <th>Backend</th>
                                <th>Base de dados</th>
                            </tr>
                        </thead>

                        <tbody>

                            <tr>
                                <td>Loja online</td>
                                <td>Catálogo e carrinho</td>
                                <td>Gestão de encomendas</td>
                                <td>Produtos, Clientes, Encomendas</td>
                            </tr>

                            <tr>
                                <td>Gestão escolar</td>
                                <td>Formulários e pautas</td>
                                <td>Gestão de classificações</td>
                                <td>Alunos, Disciplinas, Notas</td>
                            </tr>

                            <tr>
                                <td>Biblioteca</td>
                                <td>Pesquisa de livros</td>
                                <td>Gestão de empréstimos</td>
                                <td>Livros, Leitores, Empréstimos</td>
                            </tr>

                            <tr>
                                <td>Gestão de reservas</td>
                                <td>Calendário de reservas</td>
                                <td>Validação de disponibilidade</td>
                                <td>Clientes, Serviços, Reservas</td>
                            </tr>

                            <tr>
                                <td>Jogo online</td>
                                <td>Interface do jogo</td>
                                <td>Gestão de partidas</td>
                                <td>Jogadores, Partidas, Pontuações</td>
                            </tr>

                            <tr>
                                <td>Gestão de oficina</td>
                                <td>Registo de reparações</td>
                                <td>Gestão de serviços</td>
                                <td>Clientes, Veículos, Reparações</td>
                            </tr>

                        </tbody>

                    </Table>

                    <Alert variant="success" className="mt-4">

                        <Alert.Heading>
                            Reflete sobre o teu projeto PAP
                        </Alert.Heading>

                        <ol className="mb-0">

                            <li>
                                Que arquitetura pretendes utilizar?
                            </li>

                            <li>
                                Que tecnologias utilizarás no frontend?
                            </li>

                            <li>
                                Que linguagem e tecnologias utilizarás
                                no backend?
                            </li>

                            <li>
                                Qual será o SGBD utilizado?
                            </li>

                            <li>
                                Como comunicarão os diferentes
                                componentes?
                            </li>

                            <li>
                                Onde serão validados os dados?
                            </li>

                            <li>
                                Como serão protegidas as credenciais
                                de acesso à base de dados?
                            </li>

                        </ol>

                    </Alert>

                    <h5 className="mt-4">
                        Desafio — Arquitetura da tua PAP
                    </h5>

                    <p>
                        Elabora um diagrama da arquitetura do teu
                        projeto, identificando os componentes,
                        as tecnologias utilizadas e os fluxos
                        de comunicação entre eles.
                    </p>

                    <p>
                        Inclui o diagrama na documentação técnica
                        do projeto e atualiza-o sempre que existirem
                        alterações significativas na arquitetura.
                    </p>

                    <Alert variant="info" className="mb-0">

                        A arquitetura deverá ser escolhida em função
                        dos requisitos do projeto. Nem todas as PAP
                        necessitam de uma aplicação Web em três camadas.

                    </Alert>

                </Card.Body>

            </Card>

            {/* 4. Avaliar conhecimentos */}

            <Questionario
                titulo="4. Avaliar conhecimentos"
                perguntas={questionarioArquitetura}
                tema="Arquitetura das aplicações"
            />

            <Button
                as={Link}
                to="/ligacao-bd"
                variant="outline-success"
                className="mt-4"
            >

                <FaArrowLeft className="me-2" />

                Voltar à Ligação a Bases de Dados

            </Button>

        </Container>

    );
}

export default ArquiteturaAplicacoes;