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
    FaDatabase,
    FaPlug,
    FaCode,
    FaServer,
    FaShieldAlt,
    FaLaptopCode,
    FaArrowLeft
} from "react-icons/fa";

import { Link } from "react-router-dom";

import SimuladorAcessoDados
    from "../../components/SimuladorAcessoDados";

import Questionario
    from "../../components/Questionario";

import questionarioTecnologiasAcessoDados
    from "../../data/questionarioTecnologiasAcessoDados";

function TecnologiasAcessoDados() {

    return (
        <Container className="py-4">

            {/* Cabeçalho */}

            <div className="text-center mb-4">

                <FaDatabase size={60} color="#247650" />

                <h1 className="titulo-principal mt-3">
                    Tecnologias de acesso a dados
                </h1>

                <p className="lead">
                    Conectores, ligações e consultas
                    em diferentes linguagens de programação.
                </p>

            </div>

            {/* 1. APRENDER */}

            <Card className="shadow-sm mb-4">
                <Card.Body>

                    <h2 className="text-success mb-4">
                        1. Aprender
                    </h2>

                    <h4>O que é o acesso a dados?</h4>

                    <p>
                        O acesso a dados permite que uma aplicação
                        comunique com um Sistema de Gestão de Bases
                        de Dados (SGBD), executando operações de
                        consulta, inserção, atualização e eliminação
                        de registos.
                    </p>

                    <Row className="g-3 mb-4">

                        <Col md={6}>
                            <Card className="bg-light h-100">
                                <Card.Body>

                                    <h5 className="text-success">
                                        <FaPlug className="me-2" />
                                        Conectores e drivers
                                    </h5>

                                    <p>
                                        Componentes de software que
                                        permitem a comunicação entre
                                        uma linguagem de programação
                                        e um SGBD.
                                    </p>

                                    <strong>Exemplos:</strong>

                                    <ul className="mt-2 mb-0">
                                        <li>mysql-connector-python</li>
                                        <li>mysql2</li>
                                        <li>MySQL Connector/J</li>
                                        <li>MySqlConnector</li>
                                    </ul>

                                </Card.Body>
                            </Card>
                        </Col>

                        <Col md={6}>
                            <Card className="bg-light h-100">
                                <Card.Body>

                                    <h5 className="text-success">
                                        <FaCode className="me-2" />
                                        APIs de acesso a dados
                                    </h5>

                                    <p>
                                        Interfaces de programação
                                        que disponibilizam métodos
                                        para estabelecer ligações,
                                        executar instruções e
                                        processar resultados.
                                    </p>

                                    <strong>Exemplos:</strong>

                                    <ul className="mt-2 mb-0">
                                        <li>JDBC — Java</li>
                                        <li>PDO — PHP</li>
                                        <li>ADO.NET — .NET</li>
                                    </ul>

                                </Card.Body>
                            </Card>
                        </Col>

                    </Row>

                    <h4 className="mt-4">
                        <FaServer className="text-success me-2" />
                        Parâmetros de uma ligação
                    </h4>

                    <p>
                        Para estabelecer uma ligação, a aplicação
                        necessita de conhecer a localização do
                        servidor e os dados de autenticação.
                    </p>

                    <Table bordered striped responsive>
                        <thead className="table-success">
                            <tr>
                                <th>Parâmetro</th>
                                <th>Descrição</th>
                                <th>Exemplo</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td>Host</td>
                                <td>Endereço do servidor</td>
                                <td>localhost</td>
                            </tr>

                            <tr>
                                <td>Porta</td>
                                <td>Porta de comunicação</td>
                                <td>3306</td>
                            </tr>

                            <tr>
                                <td>Database</td>
                                <td>Nome da base de dados</td>
                                <td>codelab_shop</td>
                            </tr>

                            <tr>
                                <td>User</td>
                                <td>Utilizador autorizado</td>
                                <td>codelab_app</td>
                            </tr>

                            <tr>
                                <td>Password</td>
                                <td>Palavra-passe</td>
                                <td>********</td>
                            </tr>
                        </tbody>
                    </Table>

                    <Alert variant="info">
                        A porta 3306 é a porta habitual do MySQL.
                        Dependendo da instalação, poderá ser
                        utilizada outra porta, como 3307 ou 3309.
                    </Alert>

                    <h4 className="mt-4">
                        Ciclo de vida de uma ligação
                    </h4>

                    <Row className="g-2 mb-3">

                        {[
                            "Configurar",
                            "Estabelecer ligação",
                            "Executar SQL",
                            "Processar resultados",
                            "Fechar ligação"
                        ].map((etapa, indice) => (

                            <Col xs={12} md key={etapa}>

                                <div
                                    className="border rounded p-3
                                        text-center h-100 bg-light"
                                >
                                    <div className="text-success
                                        fs-4 fw-bold">
                                        {indice + 1}
                                    </div>

                                    {etapa}
                                </div>

                            </Col>

                        ))}

                    </Row>

                    <p className="mb-0">
                        Em aplicações de maior dimensão, podem
                        ser utilizados pools de ligações para
                        reutilizar ligações existentes e melhorar
                        a eficiência do acesso à base de dados.
                    </p>

                </Card.Body>
            </Card>

            {/* 2. COMPREENDER */}

            <Card className="shadow-sm mb-4">
                <Card.Body>

                    <h2 className="text-success mb-4">
                        2. Compreender
                    </h2>

                    <h4>
                        Comparação das tecnologias de acesso a dados
                    </h4>

                    <p>
                        Diferentes linguagens de programação
                        disponibilizam diferentes tecnologias
                        de acesso a bases de dados.
                    </p>

                    <Table bordered striped hover responsive>

                        <thead className="table-success">
                            <tr>
                                <th>Linguagem</th>
                                <th>Tecnologia</th>
                                <th>Conector / Driver</th>
                                <th>Aplicações típicas</th>
                            </tr>
                        </thead>

                        <tbody>

                            <tr>
                                <td><strong>Python</strong></td>
                                <td>Python DB-API</td>
                                <td>mysql-connector-python</td>
                                <td>
                                    Aplicações desktop,
                                    automação e APIs
                                </td>
                            </tr>

                            <tr>
                                <td><strong>JavaScript</strong></td>
                                <td>Node.js</td>
                                <td>mysql2</td>
                                <td>
                                    Backend, REST APIs
                                    e aplicações Full Stack
                                </td>
                            </tr>

                            <tr>
                                <td><strong>PHP</strong></td>
                                <td>PDO / MySQLi</td>
                                <td>pdo_mysql / mysqli</td>
                                <td>
                                    Sites, lojas online
                                    e aplicações Web
                                </td>
                            </tr>

                            <tr>
                                <td><strong>C#</strong></td>
                                <td>ADO.NET</td>
                                <td>MySqlConnector</td>
                                <td>
                                    Windows Forms,
                                    aplicações .NET e APIs
                                </td>
                            </tr>

                            <tr>
                                <td><strong>Java</strong></td>
                                <td>JDBC</td>
                                <td>MySQL Connector/J</td>
                                <td>
                                    Aplicações desktop,
                                    empresariais e Web
                                </td>
                            </tr>

                        </tbody>
                    </Table>

                    <Alert variant="success">
                        Independentemente da linguagem escolhida,
                        os princípios de ligação, execução de SQL,
                        tratamento de resultados e gestão de
                        recursos são semelhantes.
                    </Alert>

                    <h4 className="mt-4">
                        Consultas parametrizadas
                    </h4>

                    <p>
                        Uma consulta parametrizada separa a
                        instrução SQL dos valores introduzidos
                        pelo utilizador.
                    </p>

                    <p>
                        Esta técnica ajuda a prevenir ataques
                        de SQL Injection e facilita a execução
                        segura de consultas.
                    </p>

                    <Row className="g-3 mb-4">

                        <Col md={6}>

                            <Card className="border-danger h-100">
                                <Card.Body>

                                    <h5 className="text-danger">
                                        Abordagem insegura
                                    </h5>

                                    <pre className="bg-dark
                                        text-light p-3 rounded">
                                        <code>{`const sql =
    "SELECT * FROM Produtos " +
    "WHERE id = " + id;

await ligacao.query(sql);`}</code>
                                    </pre>

                                    <p className="mb-0">
                                        O valor é concatenado
                                        diretamente na instrução SQL.
                                    </p>

                                </Card.Body>
                            </Card>

                        </Col>

                        <Col md={6}>

                            <Card className="border-success h-100">
                                <Card.Body>

                                    <h5 className="text-success">
                                        Abordagem recomendada
                                    </h5>

                                    <pre className="bg-dark
                                        text-light p-3 rounded">
                                        <code>{`const sql =
    "SELECT * FROM Produtos " +
    "WHERE id = ?";

await ligacao.execute(sql, [id]);`}</code>
                                    </pre>

                                    <p className="mb-0">
                                        O valor é enviado
                                        separadamente como parâmetro.
                                    </p>

                                </Card.Body>
                            </Card>

                        </Col>

                    </Row>

                    <h5>
                        Parâmetros nas diferentes linguagens
                    </h5>

                    <Table bordered striped responsive>

                        <thead className="table-success">
                            <tr>
                                <th>Linguagem</th>
                                <th>Marcador</th>
                                <th>Método de parametrização</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td>Python</td>
                                <td><code>%s</code></td>
                                <td><code>cursor.execute()</code></td>
                            </tr>

                            <tr>
                                <td>Node.js</td>
                                <td><code>?</code></td>
                                <td><code>ligacao.execute()</code></td>
                            </tr>

                            <tr>
                                <td>PHP / PDO</td>
                                <td><code>?</code> ou <code>:id</code></td>
                                <td><code>prepare() / execute()</code></td>
                            </tr>

                            <tr>
                                <td>C#</td>
                                <td><code>@id</code></td>
                                <td><code>Parameters.AddWithValue()</code></td>
                            </tr>

                            <tr>
                                <td>Java</td>
                                <td><code>?</code></td>
                                <td><code>PreparedStatement.setInt()</code></td>
                            </tr>
                        </tbody>

                    </Table>

                    <h4 className="mt-4">
                        Tratamento de erros de ligação
                    </h4>

                    <Table bordered striped responsive>

                        <thead className="table-success">
                            <tr>
                                <th>Código MySQL</th>
                                <th>Descrição</th>
                                <th>Possível solução</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td>2003</td>
                                <td>Falha de ligação ao servidor</td>
                                <td>
                                    Verificar servidor, endereço,
                                    porta e rede.
                                </td>
                            </tr>

                            <tr>
                                <td>1045</td>
                                <td>Acesso negado</td>
                                <td>
                                    Verificar utilizador,
                                    palavra-passe e permissões.
                                </td>
                            </tr>

                            <tr>
                                <td>1049</td>
                                <td>Base de dados desconhecida</td>
                                <td>
                                    Confirmar o nome e a
                                    existência da base de dados.
                                </td>
                            </tr>
                        </tbody>

                    </Table>

                    <Alert variant="warning" className="mb-0">

                        <h5>
                            <FaShieldAlt className="me-2" />
                            Segurança das credenciais
                        </h5>

                        Nunca disponibilizes palavras-passe
                        reais no código React, em ficheiros
                        públicos ou num repositório GitHub.
                        Numa aplicação Web, as credenciais
                        devem permanecer no servidor.

                    </Alert>

                </Card.Body>
            </Card>

            {/* 3. EXPERIMENTAR */}

            <Card className="shadow-sm mb-4">
                <Card.Body>

                    <h2 className="text-success mb-4">
                        3. Experimentar
                    </h2>

                    <p>
                        Explora o laboratório multilinguagem
                        CodeLab — Data Connect.
                    </p>

                    <ol>
                        <li>
                            Seleciona uma das cinco linguagens.
                        </li>
                        <li>
                            Identifica o conector e o processo
                            de instalação.
                        </li>
                        <li>
                            Analisa os exemplos de código.
                        </li>
                        <li>
                            Testa a ligação ao servidor.
                        </li>
                        <li>
                            Executa uma consulta geral.
                        </li>
                        <li>
                            Executa uma consulta parametrizada.
                        </li>
                        <li>
                            Simula diferentes erros de ligação.
                        </li>
                        <li>
                            Corrige os problemas e restabelece
                            a ligação.
                        </li>
                    </ol>

                    <SimuladorAcessoDados />

                </Card.Body>
            </Card>

            {/* APLICAÇÃO À PAP */}

            <Card className="shadow-sm mb-4">
                <Card.Body>

                    <h2 className="text-success mb-4">
                        <FaLaptopCode className="me-2" />
                        Aplicação à PAP
                    </h2>

                    <p>
                        A escolha da tecnologia de acesso a dados
                        deve considerar a linguagem de programação,
                        o tipo de aplicação, o SGBD e os requisitos
                        do projeto.
                    </p>

                    <Table bordered striped hover responsive>

                        <thead className="table-success">
                            <tr>
                                <th>Projeto PAP</th>
                                <th>Tecnologia</th>
                                <th>Acesso a dados</th>
                                <th>SGBD</th>
                            </tr>
                        </thead>

                        <tbody>

                            <tr>
                                <td>Loja online</td>
                                <td>PHP / Bootstrap</td>
                                <td>PDO</td>
                                <td>MySQL / MariaDB</td>
                            </tr>

                            <tr>
                                <td>Gestão de biblioteca</td>
                                <td>Python / Tkinter</td>
                                <td>mysql-connector-python</td>
                                <td>MySQL</td>
                            </tr>

                            <tr>
                                <td>Gestão de oficina</td>
                                <td>C# / Windows Forms</td>
                                <td>MySqlConnector</td>
                                <td>MySQL / MariaDB</td>
                            </tr>

                            <tr>
                                <td>Gestão escolar</td>
                                <td>Java / Swing</td>
                                <td>JDBC / Connector/J</td>
                                <td>MySQL</td>
                            </tr>

                            <tr>
                                <td>Plataforma de reservas</td>
                                <td>React / Node.js / Express</td>
                                <td>mysql2</td>
                                <td>MySQL / MariaDB</td>
                            </tr>

                            <tr>
                                <td>Gestão de torneios</td>
                                <td>Java / JavaFX</td>
                                <td>JDBC / Connector/J</td>
                                <td>MySQL</td>
                            </tr>

                        </tbody>

                    </Table>

                    <Alert variant="success" className="mt-4">

                        <h5>Reflete sobre o teu projeto PAP</h5>

                        <ol className="mb-0">
                            <li>
                                Qual é a linguagem de programação
                                utilizada no teu projeto?
                            </li>
                            <li>
                                Qual é o SGBD mais adequado?
                            </li>
                            <li>
                                Que conector ou driver vais utilizar?
                            </li>
                            <li>
                                Como vais configurar a ligação?
                            </li>
                            <li>
                                Como vais proteger as credenciais?
                            </li>
                            <li>
                                Como vais prevenir SQL Injection?
                            </li>
                            <li>
                                Como vais tratar os erros de ligação?
                            </li>
                            <li>
                                Como vais gerir os recursos e
                                encerrar as ligações?
                            </li>
                        </ol>

                    </Alert>

                    <Alert variant="info" className="mb-0">
                        <strong>Desafio PAP:</strong> desenvolve
                        um pequeno programa que estabeleça uma
                        ligação à tua base de dados e apresente
                        os registos de uma tabela, utilizando
                        a linguagem escolhida para o teu projeto.
                    </Alert>

                </Card.Body>
            </Card>

            {/* 4. AVALIAR CONHECIMENTOS */}

            <Questionario
                titulo="4. Avaliar conhecimentos"
                perguntas={questionarioTecnologiasAcessoDados}
                tema="Tecnologias de acesso a dados"
            />

            {/* Navegação */}

            <Button
                as={Link}
                to="/ligacao-bd"
                variant="outline-success"
                className="mt-4"
            >
                <FaArrowLeft className="me-2" />
                Voltar à Ligação a bases de dados
            </Button>

        </Container>
    );
}

export default TecnologiasAcessoDados;