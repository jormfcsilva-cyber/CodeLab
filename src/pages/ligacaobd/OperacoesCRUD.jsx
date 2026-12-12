
import {
    Container,
    Card,
    Row,
    Col,
    Alert,
    Table,
    Button,
    Badge
} from "react-bootstrap";

import {
    FaDatabase,
    FaPlusCircle,
    FaSearch,
    FaEdit,
    FaTrash,
    FaCode,
    FaShieldAlt,
    FaLayerGroup,
    FaLaptopCode,
    FaArrowLeft
} from "react-icons/fa";

import { Link } from "react-router-dom";

import SimuladorCRUD from "../../components/SimuladorCRUD";
import Questionario from "../../components/Questionario";

import questionarioCRUD from "../../data/questionarioCRUD";

const operacoes = [
    {
        letra: "C",
        nome: "Create",
        descricao: "Inserir novos registos.",
        sql: "INSERT",
        cor: "success",
        icone: FaPlusCircle
    },
    {
        letra: "R",
        nome: "Read",
        descricao: "Consultar registos existentes.",
        sql: "SELECT",
        cor: "primary",
        icone: FaSearch
    },
    {
        letra: "U",
        nome: "Update",
        descricao: "Atualizar registos existentes.",
        sql: "UPDATE",
        cor: "warning",
        icone: FaEdit
    },
    {
        letra: "D",
        nome: "Delete",
        descricao: "Eliminar registos.",
        sql: "DELETE",
        cor: "danger",
        icone: FaTrash
    }
];

function OperacoesCRUD() {
    return (
        <Container className="py-4">

            {/* Cabeçalho */}
            <div className="text-center mb-4">
                <FaDatabase
                    size={60}
                    color="#247650"
                />

                <h1 className="titulo-principal mt-3">
                    Operações CRUD
                </h1>

                <p className="lead">
                    Create, Read, Update, Delete
                </p>

                <p>
                    Da interface gráfica à gestão
                    e persistência dos dados.
                </p>
            </div>

            {/* 1. Aprender */}
            <Card className="shadow-sm mb-4">
                <Card.Body>

                    <h3 className="text-success">
                        1. Aprender
                    </h3>

                    <h4>O que são operações CRUD?</h4>

                    <p>
                        CRUD é uma sigla que representa
                        as quatro operações fundamentais
                        utilizadas na gestão de dados
                        de uma aplicação informática.
                    </p>

                    <Row className="g-3 mb-4">
                        {operacoes.map(item => (
                            <Col
                                key={item.letra}
                                xs={6}
                                lg={3}
                            >
                                <Card
                                    className={`h-100 border-${item.cor}`}
                                >
                                    <Card.Body>
                                        <div className="d-flex justify-content-between align-items-center">

                                            <h2
                                                className={`text-${item.cor}`}
                                            >
                                                {item.letra}
                                            </h2>

                                            <item.icone
                                                size={25}
                                                className={`text-${item.cor}`}
                                            />
                                        </div>

                                        <h5>{item.nome}</h5>

                                        <p>
                                            {item.descricao}
                                        </p>

                                        <Badge bg={item.cor}>
                                            {item.sql}
                                        </Badge>
                                    </Card.Body>
                                </Card>
                            </Col>
                        ))}
                    </Row>

                    <h4>
                        Correspondência entre CRUD e SQL
                    </h4>

                    <Table
                        striped
                        bordered
                        responsive
                        className="mb-4"
                    >
                        <thead className="table-success">
                            <tr>
                                <th>Operação</th>
                                <th>SQL</th>
                                <th>Exemplo</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td>Create</td>
                                <td><code>INSERT</code></td>
                                <td>Registar um produto</td>
                            </tr>
                            <tr>
                                <td>Read</td>
                                <td><code>SELECT</code></td>
                                <td>Consultar o catálogo</td>
                            </tr>
                            <tr>
                                <td>Update</td>
                                <td><code>UPDATE</code></td>
                                <td>Alterar o preço</td>
                            </tr>
                            <tr>
                                <td>Delete</td>
                                <td><code>DELETE</code></td>
                                <td>Eliminar um produto</td>
                            </tr>
                        </tbody>
                    </Table>

                    <Alert variant="warning">
                        <strong>Atenção:</strong> no contexto
                        CRUD, Create corresponde à inserção
                        de registos através de INSERT e não
                        à criação de tabelas através de
                        CREATE TABLE.
                    </Alert>

                    <h4 className="mt-4">
                        <FaLayerGroup /> Separação de responsabilidades
                    </h4>

                    <p>
                        Numa aplicação organizada em camadas,
                        a interface gráfica não deve concentrar
                        toda a lógica de negócio e de acesso
                        aos dados.
                    </p>

                    <Row className="g-3 text-center mb-4">
                        <Col md={4}>
                            <Card className="h-100 border-success">
                                <Card.Body>
                                    <FaLaptopCode
                                        size={35}
                                        color="#247650"
                                    />

                                    <h5 className="mt-3">
                                        Interface gráfica
                                    </h5>

                                    <p>
                                        Formulários, tabelas,
                                        botões e interação
                                        com o utilizador.
                                    </p>

                                    <code>SimuladorCRUD.jsx</code>
                                </Card.Body>
                            </Card>
                        </Col>

                        <Col md={4}>
                            <Card className="h-100 border-success">
                                <Card.Body>
                                    <FaLayerGroup
                                        size={35}
                                        color="#247650"
                                    />

                                    <h5 className="mt-3">
                                        Camada de serviços
                                    </h5>

                                    <p>
                                        Validação, lógica da
                                        aplicação e operações
                                        CRUD.
                                    </p>

                                    <code>servicoCRUD.js</code>
                                </Card.Body>
                            </Card>
                        </Col>

                        <Col md={4}>
                            <Card className="h-100 border-success">
                                <Card.Body>
                                    <FaDatabase
                                        size={35}
                                        color="#247650"
                                    />

                                    <h5 className="mt-3">
                                        Base de dados
                                    </h5>

                                    <p>
                                        Armazenamento, consulta
                                        e integridade dos dados.
                                    </p>

                                    <code>SQLite / MySQL</code>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>

                    <h4>
                        <FaShieldAlt /> Validação e segurança
                    </h4>

                    <p>
                        Antes de executar uma operação CRUD,
                        a aplicação deve verificar se os dados
                        introduzidos são válidos.
                    </p>

                    <ul>
                        <li>
                            Verificar o preenchimento
                            dos campos obrigatórios.
                        </li>
                        <li>
                            Validar tipos de dados e
                            intervalos de valores.
                        </li>
                        <li>
                            Utilizar instruções SQL
                            parametrizadas.
                        </li>
                        <li>
                            Confirmar operações de eliminação.
                        </li>
                        <li>
                            Tratar erros e apresentar
                            mensagens ao utilizador.
                        </li>
                        <li>
                            Respeitar as restrições de
                            integridade da base de dados.
                        </li>
                    </ul>

                    <Alert variant="success" className="mb-0">
                        A separação de responsabilidades
                        facilita a manutenção, os testes,
                        a reutilização do código e a
                        evolução da aplicação.
                    </Alert>

                </Card.Body>
            </Card>

            {/* 2. Compreender */}
            <Card className="shadow-sm mb-4">
                <Card.Body>

                    <h3 className="text-success">
                        2. Compreender
                    </h3>

                    <h4>
                        <FaCode /> Operações CRUD em SQL
                    </h4>

                    <p>
                        Consideremos a tabela Produtos
                        do projeto CodeLab Shop.
                    </p>

                    <pre className="bg-dark text-light p-3 rounded">
                        <code>{`CREATE TABLE Produtos (
    id INTEGER PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    preco DECIMAL(10, 2) NOT NULL,
    stock INTEGER NOT NULL
);`}</code>
                    </pre>

                    <h5 className="text-success mt-4">
                        C — Create
                    </h5>

                    <p>Inserir um novo produto.</p>

                    <pre className="bg-dark text-light p-3 rounded">
                        <code>{`INSERT INTO Produtos (id, nome, preco, stock)
VALUES (1, 'Teclado', 24.90, 15);`}</code>
                    </pre>

                    <h5 className="text-primary mt-4">
                        R — Read
                    </h5>

                    <p>Consultar os produtos existentes.</p>

                    <pre className="bg-dark text-light p-3 rounded">
                        <code>{`SELECT id, nome, preco, stock
FROM Produtos
ORDER BY nome;`}</code>
                    </pre>

                    <h5 className="text-warning mt-4">
                        U — Update
                    </h5>

                    <p>Alterar o preço de um produto.</p>

                    <pre className="bg-dark text-light p-3 rounded">
                        <code>{`UPDATE Produtos
SET preco = 29.90
WHERE id = 1;`}</code>
                    </pre>

                    <h5 className="text-danger mt-4">
                        D — Delete
                    </h5>

                    <p>Eliminar um produto específico.</p>

                    <pre className="bg-dark text-light p-3 rounded">
                        <code>{`DELETE FROM Produtos
WHERE id = 1;`}</code>
                    </pre>

                    <Alert variant="danger">
                        <strong>Atenção à cláusula WHERE!</strong>
                        <p className="mb-0 mt-2">
                            Uma instrução UPDATE ou DELETE
                            sem WHERE pode afetar todos
                            os registos da tabela.
                        </p>
                    </Alert>

                    <h4 className="mt-4">
                        Instruções SQL parametrizadas
                    </h4>

                    <p>
                        Os valores introduzidos pelo
                        utilizador devem ser enviados
                        separadamente da instrução SQL.
                    </p>

                    <Row className="g-3 mb-4">
                        <Col lg={6}>
                            <Card className="h-100 border-danger">
                                <Card.Body>
                                    <h5 className="text-danger">
                                        Abordagem incorreta
                                    </h5>

                                    <pre className="bg-dark text-light p-3 rounded">
                                        <code>{`const sql =
    "DELETE FROM Produtos " +
    "WHERE id = " + id;

await ligacao.query(sql);`}</code>
                                    </pre>

                                    <p className="mb-0">
                                        A concatenação direta
                                        de dados não confiáveis
                                        pode permitir ataques
                                        de SQL Injection.
                                    </p>
                                </Card.Body>
                            </Card>
                        </Col>

                        <Col lg={6}>
                            <Card className="h-100 border-success">
                                <Card.Body>
                                    <h5 className="text-success">
                                        Abordagem recomendada
                                    </h5>

                                    <pre className="bg-dark text-light p-3 rounded">
                                        <code>{`const sql =
    "DELETE FROM Produtos WHERE id = ?";

await ligacao.execute(sql, [id]);`}</code>
                                    </pre>

                                    <p className="mb-0">
                                        A instrução SQL e os
                                        parâmetros são enviados
                                        separadamente.
                                    </p>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>

                    <h4>Implementação multilinguagem</h4>

                    <p>
                        Independentemente da linguagem de
                        programação escolhida, as operações
                        CRUD seguem os mesmos princípios.
                    </p>

                    <Table striped bordered responsive>
                        <thead className="table-success">
                            <tr>
                                <th>Linguagem</th>
                                <th>Tecnologia</th>
                                <th>Execução parametrizada</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td>Python</td>
                                <td>mysql-connector-python</td>
                                <td><code>cursor.execute()</code></td>
                            </tr>
                            <tr>
                                <td>Node.js</td>
                                <td>mysql2</td>
                                <td><code>execute()</code></td>
                            </tr>
                            <tr>
                                <td>PHP</td>
                                <td>PDO</td>
                                <td><code>prepare() / execute()</code></td>
                            </tr>
                            <tr>
                                <td>C#</td>
                                <td>MySqlConnector</td>
                                <td><code>MySqlCommand</code></td>
                            </tr>
                            <tr>
                                <td>Java</td>
                                <td>JDBC</td>
                                <td><code>PreparedStatement</code></td>
                            </tr>
                        </tbody>
                    </Table>

                    <Alert variant="info" className="mb-0">
                        No laboratório seguinte poderás
                        executar operações CRUD reais e
                        observar exemplos de implementação
                        nas cinco linguagens.
                    </Alert>

                </Card.Body>
            </Card>

            {/* 3. Experimentar */}
            <Card className="shadow-sm mb-4">
                <Card.Body>

                    <h3 className="text-success">
                        3. Experimentar
                    </h3>

                    <h4>Laboratório interativo — CRUD Lab</h4>

                    <p>
                        Utiliza o laboratório para compreender
                        a relação entre as ações realizadas
                        na interface gráfica e as instruções
                        SQL executadas na base de dados.
                    </p>

                    <ol>
                        <li>Consulta os produtos existentes.</li>
                        <li>Insere um novo produto.</li>
                        <li>Altera o preço e o stock.</li>
                        <li>Experimenta introduzir dados inválidos.</li>
                        <li>Elimina um produto após confirmação.</li>
                        <li>Observa as instruções SQL e os parâmetros.</li>
                        <li>Compara as cinco linguagens de programação.</li>
                        <li>Reinicia o laboratório.</li>
                    </ol>

                    <SimuladorCRUD />

                </Card.Body>
            </Card>

            {/* Aplicação à PAP */}
            <Card className="shadow-sm mb-4">
                <Card.Body>

                    <h3 className="text-success">
                        <FaLaptopCode /> Aplicação à PAP
                    </h3>

                    <p>
                        As operações CRUD estão presentes
                        na maioria das aplicações de gestão.
                        Identifica as entidades do teu projeto
                        PAP que necessitam destas operações.
                    </p>

                    <Table
                        striped
                        bordered
                        responsive
                    >
                        <thead className="table-success">
                            <tr>
                                <th>Projeto PAP</th>
                                <th>Create</th>
                                <th>Read</th>
                                <th>Update</th>
                                <th>Delete</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td>Loja online</td>
                                <td>Registar produto</td>
                                <td>Consultar catálogo</td>
                                <td>Alterar preço</td>
                                <td>Eliminar produto</td>
                            </tr>

                            <tr>
                                <td>Gestão escolar</td>
                                <td>Registar aluno</td>
                                <td>Consultar alunos</td>
                                <td>Atualizar contacto</td>
                                <td>Eliminar registo</td>
                            </tr>

                            <tr>
                                <td>Biblioteca</td>
                                <td>Adicionar livro</td>
                                <td>Pesquisar livros</td>
                                <td>Alterar informação</td>
                                <td>Eliminar livro</td>
                            </tr>

                            <tr>
                                <td>Gestão de reservas</td>
                                <td>Criar reserva</td>
                                <td>Consultar reservas</td>
                                <td>Alterar data</td>
                                <td>Eliminar reserva</td>
                            </tr>

                            <tr>
                                <td>Gestão de eventos</td>
                                <td>Criar evento</td>
                                <td>Consultar agenda</td>
                                <td>Alterar horário</td>
                                <td>Eliminar evento</td>
                            </tr>

                            <tr>
                                <td>Aplicação de nutrição</td>
                                <td>Registar refeição</td>
                                <td>Consultar histórico</td>
                                <td>Corrigir registo</td>
                                <td>Eliminar registo</td>
                            </tr>

                            <tr>
                                <td>Jogo</td>
                                <td>Criar perfil</td>
                                <td>Consultar progresso</td>
                                <td>Atualizar pontuação</td>
                                <td>Eliminar perfil</td>
                            </tr>
                        </tbody>
                    </Table>

                    <h4 className="mt-4">
                        Planeamento das operações CRUD
                    </h4>

                    <p>
                        Para cada entidade do teu projeto,
                        procura responder às seguintes
                        questões:
                    </p>

                    <ul>
                        <li>
                            Que dados necessito de armazenar?
                        </li>
                        <li>
                            Que operações CRUD são necessárias?
                        </li>
                        <li>
                            Que formulários devo implementar?
                        </li>
                        <li>
                            Que validações devem ser realizadas?
                        </li>
                        <li>
                            Quem tem autorização para
                            executar cada operação?
                        </li>
                        <li>
                            Como serão tratados os erros?
                        </li>
                        <li>
                            Que testes devo realizar?
                        </li>
                    </ul>

                    <Alert variant="warning">
                        Nem todas as entidades devem permitir
                        a eliminação definitiva de registos.
                        Em determinados sistemas pode ser
                        preferível desativar ou arquivar
                        os dados, preservando o histórico.
                    </Alert>

                    <Alert variant="success" className="mb-0">
                        <strong>Desafio PAP:</strong> seleciona
                        uma entidade do teu projeto e planeia
                        a implementação das respetivas
                        operações CRUD, identificando os
                        formulários, as instruções SQL,
                        as validações e os testes necessários.
                    </Alert>

                </Card.Body>
            </Card>

            {/* 4. Avaliar conhecimentos */}
            <Questionario
                titulo="4. Avaliar conhecimentos"
                perguntas={questionarioCRUD}
                tema="Operações CRUD"
            />

            <Button
                as={Link}
                to="/ligacao-bd"
                variant="outline-success"
                className="mt-4"
            >
                <FaArrowLeft /> Voltar à Ligação a BD
            </Button>

        </Container>
    );
}

export default OperacoesCRUD;
