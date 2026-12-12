
import {
    Container,
    Card,
    Row,
    Col,
    Table,
    Alert,
    Button,
    Badge
} from "react-bootstrap";

import {
    FaGlobe,
    FaLaptopCode,
    FaServer,
    FaDatabase,
    FaArrowDown,
    FaArrowUp,
    FaArrowLeft,
    FaCode
} from "react-icons/fa";

import { Link } from "react-router-dom";

import SimuladorAPI from "../../components/SimuladorAPI";
import Questionario from "../../components/Questionario";
import questionarioRESTAPI from "../../data/questionarioRestAPI";

function DiagramaREST() {
    return (
        <div className="text-center my-4 mx-auto"
            style={{ maxWidth: "550px" }}>

            <Card className="border-success bg-light">
                <Card.Body>
                    <FaLaptopCode size={35} color="#247650" />
                    <h5 className="mt-2">Frontend — Cliente</h5>
                    <p className="mb-0">
                        React / Aplicação Web / Mobile
                    </p>
                </Card.Body>
            </Card>

            <Row className="my-3 align-items-center">
                <Col>
                    <FaArrowDown color="#247650" size={25} />
                    <div>Pedido HTTP</div>
                </Col>
                <Col>
                    <FaArrowUp color="#247650" size={25} />
                    <div>Resposta JSON</div>
                </Col>
            </Row>

            <Card className="text-white"
                style={{ backgroundColor: "#18543e" }}>
                <Card.Body>
                    <FaServer size={35} />
                    <h5 className="mt-2">Backend — REST API</h5>
                    <p>GET · POST · PUT · PATCH · DELETE</p>
                    <p className="mb-0">
                        Validação e lógica de negócio
                    </p>
                </Card.Body>
            </Card>

            <Row className="my-3 align-items-center">
                <Col>
                    <FaArrowDown color="#247650" size={25} />
                    <div>Instruções SQL</div>
                </Col>
                <Col>
                    <FaArrowUp color="#247650" size={25} />
                    <div>Resultados</div>
                </Col>
            </Row>

            <Card className="border-success bg-light">
                <Card.Body>
                    <FaDatabase size={35} color="#247650" />
                    <h5 className="mt-2">Base de dados</h5>
                    <p className="mb-0">
                        MySQL / MariaDB / SQLite
                    </p>
                </Card.Body>
            </Card>
        </div>
    );
}

function RestAPI() {
    return (
        <Container className="py-4">

            {/* Cabeçalho */}
            <div className="text-center mb-4">
                <FaGlobe size={60} color="#247650" />

                <h1 className="titulo-principal mt-3">
                    REST API
                </h1>

                <p className="lead">
                    Comunicação entre aplicações através de HTTP
                </p>
            </div>

            {/* 1. Aprender */}
            <Card className="shadow-sm mb-4">
                <Card.Body>

                    <h2 className="text-success mb-4">
                        1. Aprender
                    </h2>

                    <h4>O que é uma API?</h4>

                    <p>
                        Uma API (Application Programming Interface)
                        é uma interface que permite a comunicação
                        entre diferentes componentes de software
                        ou aplicações.
                    </p>

                    <h4>O que é REST?</h4>

                    <p>
                        REST (Representational State Transfer)
                        é um estilo arquitetural utilizado no
                        desenvolvimento de sistemas distribuídos,
                        frequentemente através do protocolo HTTP.
                    </p>

                    <p>
                        Numa API REST, os recursos são identificados
                        através de endereços e manipulados utilizando
                        métodos HTTP.
                    </p>

                    <Alert variant="success">
                        Uma API permite separar a interface gráfica
                        da lógica de negócio e do acesso aos dados.
                    </Alert>

                    <h4 className="mt-4">
                        Arquitetura de uma aplicação com REST API
                    </h4>

                    <DiagramaREST />

                    <h4 className="mt-4">
                        Princípios fundamentais
                    </h4>

                    <Table striped bordered responsive>
                        <thead className="table-success">
                            <tr>
                                <th>Princípio</th>
                                <th>Descrição</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Cliente-servidor</td>
                                <td>
                                    Separação entre a interface
                                    e os serviços disponibilizados
                                    pelo servidor.
                                </td>
                            </tr>
                            <tr>
                                <td>Stateless</td>
                                <td>
                                    Cada pedido contém a informação
                                    necessária ao seu processamento,
                                    sem depender do contexto de
                                    sessão de pedidos anteriores.
                                </td>
                            </tr>
                            <tr>
                                <td>Recursos</td>
                                <td>
                                    Os recursos são identificados
                                    através de URI.
                                </td>
                            </tr>
                            <tr>
                                <td>Interface uniforme</td>
                                <td>
                                    Comunicação através de uma
                                    interface consistente e de
                                    operações padronizadas.
                                </td>
                            </tr>
                            <tr>
                                <td>Cache</td>
                                <td>
                                    As respostas indicam se podem
                                    ser reutilizadas através
                                    de mecanismos de cache.
                                </td>
                            </tr>
                            <tr>
                                <td>Sistema em camadas</td>
                                <td>
                                    A comunicação pode passar por
                                    componentes intermédios,
                                    como proxies e gateways.
                                </td>
                            </tr>
                        </tbody>
                    </Table>

                    <h4 className="mt-4">
                        Métodos HTTP e operações CRUD
                    </h4>

                    <Table striped bordered responsive>
                        <thead className="table-success">
                            <tr>
                                <th>HTTP</th>
                                <th>CRUD</th>
                                <th>SQL</th>
                                <th>Finalidade</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td>
                                    <Badge bg="success">POST</Badge>
                                </td>
                                <td>Create</td>
                                <td>INSERT</td>
                                <td>Criar um recurso</td>
                            </tr>
                            <tr>
                                <td>
                                    <Badge bg="primary">GET</Badge>
                                </td>
                                <td>Read</td>
                                <td>SELECT</td>
                                <td>Consultar recursos</td>
                            </tr>
                            <tr>
                                <td>
                                    <Badge bg="warning" text="dark">
                                        PUT
                                    </Badge>
                                </td>
                                <td>Update</td>
                                <td>UPDATE</td>
                                <td>Substituir um recurso</td>
                            </tr>
                            <tr>
                                <td>
                                    <Badge bg="info" text="dark">
                                        PATCH
                                    </Badge>
                                </td>
                                <td>Update</td>
                                <td>UPDATE</td>
                                <td>Alterar parcialmente</td>
                            </tr>
                            <tr>
                                <td>
                                    <Badge bg="danger">DELETE</Badge>
                                </td>
                                <td>Delete</td>
                                <td>DELETE</td>
                                <td>Eliminar um recurso</td>
                            </tr>
                        </tbody>
                    </Table>

                    <Alert variant="info">
                        Esta correspondência entre HTTP, CRUD e SQL
                        é habitual em aplicações de gestão, mas
                        não é obrigatoriamente direta.
                    </Alert>

                    <h4 className="mt-4">
                        Endpoints
                    </h4>

                    <p>
                        Um endpoint corresponde a um ponto de acesso
                        disponibilizado pela API. A combinação do
                        método HTTP com o endereço determina a
                        operação solicitada.
                    </p>

                    <Table striped bordered responsive>
                        <thead className="table-success">
                            <tr>
                                <th>Método</th>
                                <th>Endpoint</th>
                                <th>Operação</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>GET</td>
                                <td><code>/api/produtos</code></td>
                                <td>Consultar todos os produtos</td>
                            </tr>
                            <tr>
                                <td>GET</td>
                                <td><code>/api/produtos/1</code></td>
                                <td>Consultar o produto 1</td>
                            </tr>
                            <tr>
                                <td>POST</td>
                                <td><code>/api/produtos</code></td>
                                <td>Criar um produto</td>
                            </tr>
                            <tr>
                                <td>PUT</td>
                                <td><code>/api/produtos/1</code></td>
                                <td>Substituir o produto 1</td>
                            </tr>
                            <tr>
                                <td>PATCH</td>
                                <td><code>/api/produtos/1</code></td>
                                <td>Alterar alguns campos</td>
                            </tr>
                            <tr>
                                <td>DELETE</td>
                                <td><code>/api/produtos/1</code></td>
                                <td>Eliminar o produto 1</td>
                            </tr>
                        </tbody>
                    </Table>

                    <h4 className="mt-4">
                        Códigos de estado HTTP
                    </h4>

                    <Table striped bordered responsive>
                        <thead className="table-success">
                            <tr>
                                <th>Código</th>
                                <th>Estado</th>
                                <th>Significado</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td><Badge bg="success">200</Badge></td>
                                <td>OK</td>
                                <td>Pedido executado com sucesso</td>
                            </tr>
                            <tr>
                                <td><Badge bg="success">201</Badge></td>
                                <td>Created</td>
                                <td>Recurso criado com sucesso</td>
                            </tr>
                            <tr>
                                <td><Badge bg="success">204</Badge></td>
                                <td>No Content</td>
                                <td>Sucesso sem corpo de resposta</td>
                            </tr>
                            <tr>
                                <td><Badge bg="danger">400</Badge></td>
                                <td>Bad Request</td>
                                <td>Pedido inválido</td>
                            </tr>
                            <tr>
                                <td><Badge bg="danger">401</Badge></td>
                                <td>Unauthorized</td>
                                <td>Autenticação ausente ou inválida</td>
                            </tr>
                            <tr>
                                <td><Badge bg="danger">403</Badge></td>
                                <td>Forbidden</td>
                                <td>Acesso não autorizado</td>
                            </tr>
                            <tr>
                                <td><Badge bg="danger">404</Badge></td>
                                <td>Not Found</td>
                                <td>Recurso não encontrado</td>
                            </tr>
                            <tr>
                                <td><Badge bg="danger">405</Badge></td>
                                <td>Method Not Allowed</td>
                                <td>Método não permitido</td>
                            </tr>
                            <tr>
                                <td><Badge bg="danger">409</Badge></td>
                                <td>Conflict</td>
                                <td>Conflito com o estado do recurso</td>
                            </tr>
                            <tr>
                                <td><Badge bg="danger">500</Badge></td>
                                <td>Internal Server Error</td>
                                <td>Erro interno do servidor</td>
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

                    <h4>Exemplo 1 — Consultar um produto</h4>

                    <h6 className="mt-3">Pedido HTTP</h6>

                    <pre className="bg-dark text-light p-3 rounded">
                        <code>{`GET /api/produtos/1 HTTP/1.1
Host: localhost:3000
Accept: application/json`}</code>
                    </pre>

                    <h6>Resposta HTTP</h6>

                    <pre className="bg-dark text-light p-3 rounded">
                        <code>{`HTTP/1.1 200 OK
Content-Type: application/json

{
    "id": 1,
    "nome": "Teclado",
    "preco": 24.90,
    "stock": 15
}`}</code>
                    </pre>

                    <h6>Instrução SQL associada</h6>

                    <pre className="bg-dark text-light p-3 rounded">
                        <code>{`SELECT *
FROM Produtos
WHERE id = ?;`}</code>
                    </pre>

                    <p>
                        O servidor associa o valor 1 ao parâmetro
                        da instrução SQL e devolve o produto
                        em formato JSON.
                    </p>

                    <hr />

                    <h4>Exemplo 2 — Criar um produto</h4>

                    <h6 className="mt-3">Pedido HTTP</h6>

                    <pre className="bg-dark text-light p-3 rounded">
                        <code>{`POST /api/produtos HTTP/1.1
Host: localhost:3000
Content-Type: application/json

{
    "nome": "Colunas Bluetooth",
    "preco": 29.90,
    "stock": 10
}`}</code>
                    </pre>

                    <h6>Exemplo de resposta HTTP</h6>

                    <pre className="bg-dark text-light p-3 rounded">
                        <code>{`HTTP/1.1 201 Created
Content-Type: application/json
Location: /api/produtos/6

{
    "id": 6,
    "nome": "Colunas Bluetooth",
    "preco": 29.90,
    "stock": 10
}`}</code>
                    </pre>

                    <h6>Instrução SQL associada</h6>

                    <pre className="bg-dark text-light p-3 rounded">
                        <code>{`INSERT INTO Produtos (nome, preco, stock)
VALUES (?, ?, ?);`}</code>
                    </pre>

                    <Alert variant="success">
                        Os parâmetros SQL permitem separar os dados
                        recebidos da estrutura da instrução SQL,
                        ajudando a prevenir ataques de SQL Injection.
                    </Alert>

                    <hr />

                    <h4>Exemplo 3 — Eliminar um produto</h4>

                    <pre className="bg-dark text-light p-3 rounded">
                        <code>{`DELETE /api/produtos/6 HTTP/1.1
Host: localhost:3000`}</code>
                    </pre>

                    <pre className="bg-dark text-light p-3 rounded">
                        <code>{`HTTP/1.1 204 No Content`}</code>
                    </pre>

                    <p>
                        O código 204 indica que a operação foi
                        executada com sucesso, sem devolver um
                        corpo de resposta.
                    </p>

                    <hr />

                    <h4>Exemplo 4 — Produto inexistente</h4>

                    <pre className="bg-dark text-light p-3 rounded">
                        <code>{`GET /api/produtos/999 HTTP/1.1
Host: localhost:3000`}</code>
                    </pre>

                    <pre className="bg-dark text-light p-3 rounded">
                        <code>{`HTTP/1.1 404 Not Found
Content-Type: application/json

{
    "erro": "Produto não encontrado"
}`}</code>
                    </pre>

                    <hr />

                    <h4>
                        <FaCode className="text-success me-2" />
                        Consumir uma API com JavaScript
                    </h4>

                    <p>
                        A função fetch() permite efetuar pedidos
                        HTTP a partir de uma aplicação JavaScript.
                    </p>

                    <h6>Consultar produtos</h6>

                    <pre className="bg-dark text-light p-3 rounded">
                        <code>{`async function consultarProdutos() {
    try {
        const resposta = await fetch(
            "http://localhost:3000/api/produtos"
        );

        if (!resposta.ok) {
            throw new Error(
                "Erro HTTP: " + resposta.status
            );
        }

        const produtos = await resposta.json();

        console.log(produtos);

        return produtos;

    } catch (erro) {
        console.error(erro.message);
        throw erro;
    }
}`}</code>
                    </pre>

                    <h6>Criar um produto</h6>

                    <pre className="bg-dark text-light p-3 rounded">
                        <code>{`async function criarProduto(produto) {
    const resposta = await fetch(
        "http://localhost:3000/api/produtos",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(produto)
        }
    );

    if (!resposta.ok) {
        throw new Error(
            "Erro HTTP: " + resposta.status
        );
    }

    return await resposta.json();
}`}</code>
                    </pre>

                    <Table striped bordered responsive>
                        <thead className="table-success">
                            <tr>
                                <th>Elemento</th>
                                <th>Finalidade</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td><code>fetch()</code></td>
                                <td>Efetuar um pedido HTTP</td>
                            </tr>
                            <tr>
                                <td><code>async / await</code></td>
                                <td>Gerir operações assíncronas</td>
                            </tr>
                            <tr>
                                <td><code>resposta.ok</code></td>
                                <td>Verificar se o estado é 2xx</td>
                            </tr>
                            <tr>
                                <td><code>resposta.json()</code></td>
                                <td>Interpretar o corpo JSON</td>
                            </tr>
                            <tr>
                                <td><code>JSON.stringify()</code></td>
                                <td>Converter dados em texto JSON</td>
                            </tr>
                            <tr>
                                <td><code>try / catch</code></td>
                                <td>Tratar exceções</td>
                            </tr>
                        </tbody>
                    </Table>

                    <Alert variant="warning">
                        <strong>Atenção:</strong> estes exemplos
                        pressupõem uma API real em execução
                        na porta 3000, com os endpoints indicados
                        e, quando necessário, CORS configurado.
                        O laboratório CodeLab não necessita
                        desse servidor.
                    </Alert>

                    <h4 className="mt-4">
                        Ferramentas de desenvolvimento e teste
                    </h4>

                    <Table striped bordered responsive>
                        <thead className="table-success">
                            <tr>
                                <th>Ferramenta</th>
                                <th>Utilização</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Postman</td>
                                <td>Testar pedidos e respostas HTTP</td>
                            </tr>
                            <tr>
                                <td>Insomnia</td>
                                <td>Desenvolver e testar APIs</td>
                            </tr>
                            <tr>
                                <td>Thunder Client</td>
                                <td>Testar APIs através do VS Code</td>
                            </tr>
                            <tr>
                                <td>Swagger / OpenAPI</td>
                                <td>Documentar e explorar endpoints</td>
                            </tr>
                            <tr>
                                <td>Browser DevTools</td>
                                <td>Analisar pedidos no separador Network</td>
                            </tr>
                        </tbody>
                    </Table>

                </Card.Body>
            </Card>

            {/* 3. Experimentar */}
            <Card className="shadow-sm mb-4">
                <Card.Body>

                    <h2 className="text-success mb-4">
                        3. Experimentar
                    </h2>

                    <p>
                        Utiliza o laboratório CodeLab — API Lab
                        para experimentar diferentes métodos HTTP
                        e observar as alterações na base de dados.
                    </p>

                    <Alert variant="success">
                        <strong>Desafio:</strong>
                        <ol className="mt-2 mb-0">
                            <li>Consulta todos os produtos.</li>
                            <li>Consulta um produto pelo seu ID.</li>
                            <li>Cria um novo produto.</li>
                            <li>Atualiza o produto criado.</li>
                            <li>Elimina esse produto.</li>
                            <li>Consulta um produto inexistente.</li>
                            <li>Envia um pedido com dados inválidos.</li>
                            <li>Analisa os códigos HTTP e o histórico.</li>
                        </ol>
                    </Alert>

                    <SimuladorAPI />

                    <Alert variant="info" className="mt-4 mb-0">
                        <strong>Nota técnica:</strong> o laboratório
                        simula pedidos e respostas HTTP através de
                        JavaScript, executando operações SQL reais
                        numa base de dados SQLite em memória.
                        Não existe comunicação com um servidor HTTP
                        externo e os dados não são guardados
                        permanentemente.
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
                        Uma REST API permite disponibilizar as
                        funcionalidades de um projeto a diferentes
                        interfaces, como aplicações Web, aplicações
                        móveis e aplicações desktop.
                    </p>

                    <Table striped bordered responsive>
                        <thead className="table-success">
                            <tr>
                                <th>Projeto PAP</th>
                                <th>Exemplo de endpoint</th>
                                <th>Funcionalidade</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Loja online</td>
                                <td>GET /api/produtos</td>
                                <td>Consultar o catálogo</td>
                            </tr>
                            <tr>
                                <td>Gestão escolar</td>
                                <td>GET /api/alunos</td>
                                <td>Consultar alunos</td>
                            </tr>
                            <tr>
                                <td>Biblioteca</td>
                                <td>POST /api/emprestimos</td>
                                <td>Registar empréstimos</td>
                            </tr>
                            <tr>
                                <td>Gestão de reservas</td>
                                <td>POST /api/reservas</td>
                                <td>Criar uma reserva</td>
                            </tr>
                            <tr>
                                <td>Jogo</td>
                                <td>GET /api/ranking</td>
                                <td>Consultar classificações</td>
                            </tr>
                            <tr>
                                <td>Gestão de oficina</td>
                                <td>PUT /api/reparacoes/1</td>
                                <td>Atualizar uma reparação</td>
                            </tr>
                            <tr>
                                <td>Plataforma multimédia</td>
                                <td>GET /api/filmes</td>
                                <td>Consultar filmes</td>
                            </tr>
                        </tbody>
                    </Table>

                    <h4 className="mt-4">
                        Tecnologias para desenvolver uma API
                    </h4>

                    <Table striped bordered responsive>
                        <thead className="table-success">
                            <tr>
                                <th>Linguagem</th>
                                <th>Tecnologia</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Python</td>
                                <td>Flask / FastAPI / Django REST Framework</td>
                            </tr>
                            <tr>
                                <td>JavaScript / Node.js</td>
                                <td>Express / Fastify</td>
                            </tr>
                            <tr>
                                <td>PHP</td>
                                <td>PHP / Laravel / Slim</td>
                            </tr>
                            <tr>
                                <td>C#</td>
                                <td>ASP.NET Core Web API</td>
                            </tr>
                            <tr>
                                <td>Java</td>
                                <td>Spring Boot</td>
                            </tr>
                        </tbody>
                    </Table>

                    <h4 className="mt-4">
                        Planear a API do teu projeto
                    </h4>

                    <p>
                        Antes de implementar uma API, identifica
                        os recursos e define as operações que
                        deverão ser disponibilizadas.
                    </p>

                    <Table striped bordered responsive>
                        <thead className="table-success">
                            <tr>
                                <th>Recurso</th>
                                <th>Método</th>
                                <th>Endpoint</th>
                                <th>Resposta esperada</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Produtos</td>
                                <td>GET</td>
                                <td>/api/produtos</td>
                                <td>200 — Lista de produtos</td>
                            </tr>
                            <tr>
                                <td>Produtos</td>
                                <td>POST</td>
                                <td>/api/produtos</td>
                                <td>201 — Produto criado</td>
                            </tr>
                            <tr>
                                <td>Produtos</td>
                                <td>PUT</td>
                                <td>/api/produtos/1</td>
                                <td>200 — Produto atualizado</td>
                            </tr>
                            <tr>
                                <td>Produtos</td>
                                <td>DELETE</td>
                                <td>/api/produtos/1</td>
                                <td>204 — Produto eliminado</td>
                            </tr>
                        </tbody>
                    </Table>

                    <Alert variant="success" className="mt-4">
                        <h5>Reflete sobre o teu projeto PAP</h5>

                        <ol className="mb-0">
                            <li>
                                Que recursos serão disponibilizados
                                pela tua aplicação?
                            </li>
                            <li>
                                Que endpoints deverás implementar?
                            </li>
                            <li>
                                Que métodos HTTP serão necessários?
                            </li>
                            <li>
                                Que dados serão enviados e recebidos
                                em formato JSON?
                            </li>
                            <li>
                                Que operações necessitam de
                                autenticação e autorização?
                            </li>
                            <li>
                                Como serão tratados os pedidos
                                inválidos e os erros?
                            </li>
                            <li>
                                Que tecnologia utilizarás para
                                implementar o backend?
                            </li>
                        </ol>
                    </Alert>

                    <Alert variant="warning" className="mb-0">
                        <strong>Segurança:</strong> numa aplicação
                        real, as credenciais da base de dados
                        devem permanecer no servidor. A API deve
                        validar os dados recebidos e controlar
                        o acesso aos recursos protegidos.
                    </Alert>

                </Card.Body>
            </Card>

            {/* 4. Avaliar conhecimentos */}
            <Questionario
                titulo="4. Avaliar conhecimentos"
                perguntas={questionarioRESTAPI}
                tema="REST API"
            />

            {/* Navegação */}
            <Button
                as={Link}
                to="/ligacao-bd"
                variant="outline-success"
                className="mt-3"
            >
                <FaArrowLeft className="me-2" />
                Voltar à Ligação a BD
            </Button>

        </Container>
    );
}

export default RestAPI;
