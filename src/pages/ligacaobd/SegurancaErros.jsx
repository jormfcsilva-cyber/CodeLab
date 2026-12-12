import { useState } from "react";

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
    FaShieldAlt,
    FaDatabase,
    FaUserLock,
    FaCheckDouble,
    FaExclamationTriangle,
    FaFileAlt,
    FaKey,
    FaCode,
    FaLaptopCode,
    FaArrowLeft
} from "react-icons/fa";

import { Link } from "react-router-dom";

import SimuladorSeguranca from
    "../../components/SimuladorSeguranca";

import Questionario from
    "../../components/Questionario";

import questionarioSegurancaErros from
    "../../data/questionarioSegurancaErros";


// Exemplos de segurança nas cinco linguagens

const exemplosLinguagens = [
    {
        nome: "Python",
        tecnologia: "mysql-connector-python",
        codigo: `import os
import logging
import mysql.connector

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s %(levelname)s %(message)s"
)

ligacao = None
cursor = None

try:
    ligacao = mysql.connector.connect(
        host=os.environ["DB_HOST"],
        database=os.environ["DB_NAME"],
        user=os.environ["DB_USER"],
        password=os.environ["DB_PASSWORD"]
    )

    cursor = ligacao.cursor(dictionary=True)

    nome = "Teclado"

    sql = """
        SELECT * FROM Produtos
        WHERE nome = %s
    """

    cursor.execute(sql, (nome,))

    for produto in cursor.fetchall():
        print(produto)

    logging.info("Consulta executada.")

except (mysql.connector.Error, KeyError):
    logging.error("Falha na consulta ou configuração.")

finally:
    if cursor is not None:
        cursor.close()

    if ligacao is not None:
        ligacao.close()`
    },
    {
        nome: "Node.js",
        tecnologia: "mysql2 / promise",
        codigo: `import "dotenv/config";
import mysql from "mysql2/promise";

let ligacao;

try {
    ligacao = await mysql.createConnection({
        host: process.env.DB_HOST,
        database: process.env.DB_NAME,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD
    });

    const nome = "Teclado";

    const sql =
        "SELECT * FROM Produtos WHERE nome = ?";

    const [produtos] = await ligacao.execute(
        sql,
        [nome]
    );

    console.log(produtos);
    console.info("Consulta executada.");

} catch (erro) {
    console.error("Falha na consulta.");

} finally {
    if (ligacao) {
        await ligacao.end();
    }
}`
    },
    {
        nome: "PHP",
        tecnologia: "PDO",
        codigo: `<?php

$pdo = null;
$stmt = null;

try {
    $host = getenv("DB_HOST");
    $db = getenv("DB_NAME");

    $pdo = new PDO(
        "mysql:host=$host;dbname=$db;charset=utf8mb4",
        getenv("DB_USER"),
        getenv("DB_PASSWORD"),
        [
            PDO::ATTR_ERRMODE =>
                PDO::ERRMODE_EXCEPTION,

            PDO::ATTR_EMULATE_PREPARES =>
                false
        ]
    );

    $nome = "Teclado";

    $sql = "SELECT * FROM Produtos
            WHERE nome = :nome";

    $stmt = $pdo->prepare($sql);

    $stmt->execute([
        "nome" => $nome
    ]);

    $produtos = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode($produtos);

    error_log("INFO: Consulta executada.");

} catch (PDOException $erro) {
    http_response_code(500);

    error_log("ERROR: Falha na consulta.");

    echo json_encode([
        "erro" => "Erro interno."
    ]);

} finally {
    $stmt = null;
    $pdo = null;
}
?>`
    },
    {
        nome: "C#",
        tecnologia: "MySqlConnector",
        codigo: `using System;
using MySqlConnector;

try
{
    var config = new MySqlConnectionStringBuilder
    {
        Server = Environment.GetEnvironmentVariable(
            "DB_HOST"
        ) ?? "",

        Database = Environment.GetEnvironmentVariable(
            "DB_NAME"
        ) ?? "",

        UserID = Environment.GetEnvironmentVariable(
            "DB_USER"
        ) ?? "",

        Password = Environment.GetEnvironmentVariable(
            "DB_PASSWORD"
        ) ?? ""
    };

    using var ligacao =
        new MySqlConnection(config.ConnectionString);

    ligacao.Open();

    string sql =
        "SELECT * FROM Produtos WHERE nome = @nome";

    using var comando =
        new MySqlCommand(sql, ligacao);

    comando.Parameters.AddWithValue(
        "@nome", "Teclado"
    );

    using var leitor = comando.ExecuteReader();

    while (leitor.Read())
    {
        Console.WriteLine(leitor["nome"]);
    }

    Console.WriteLine("INFO: Consulta executada.");
}
catch (MySqlException)
{
    Console.Error.WriteLine(
        "ERROR: Falha na consulta."
    );
}

// using garante a libertação dos recursos.`
    },
    {
        nome: "Java",
        tecnologia: "JDBC / MySQL Connector/J",
        codigo: `import java.sql.*;
import java.util.logging.Logger;

public class ConsultaSegura {

    private static final Logger LOG =
        Logger.getLogger(
            ConsultaSegura.class.getName()
        );

    public static void main(String[] args) {

        String url =
            "jdbc:mysql://" +
            System.getenv("DB_HOST") +
            ":3306/" +
            System.getenv("DB_NAME");

        String sql =
            "SELECT * FROM Produtos WHERE nome = ?";

        try (
            Connection ligacao =
                DriverManager.getConnection(
                    url,
                    System.getenv("DB_USER"),
                    System.getenv("DB_PASSWORD")
                );

            PreparedStatement comando =
                ligacao.prepareStatement(sql)
        ) {
            comando.setString(1, "Teclado");

            try (
                ResultSet resultado =
                    comando.executeQuery()
            ) {
                while (resultado.next()) {
                    System.out.println(
                        resultado.getString("nome")
                    );
                }
            }

            LOG.info("Consulta executada.");

        } catch (SQLException erro) {
            LOG.severe("Falha na consulta.");
        }

        // try-with-resources fecha os recursos.
    }
}`
    }
];


// Conceitos fundamentais

const conceitosSeguranca = [
    {
        titulo: "SQL Injection",
        icone: FaDatabase,
        descricao:
            "Ocorre quando dados introduzidos pelo utilizador interferem na interpretação de uma instrução SQL.",
        protecao:
            "Utilizar consultas parametrizadas e evitar a concatenação de dados nas instruções SQL."
    },
    {
        titulo: "Validação de dados",
        icone: FaCheckDouble,
        descricao:
            "Verificar se os dados respeitam os tipos, formatos, limites e regras de negócio definidos.",
        protecao:
            "Validar no frontend, no backend e utilizar restrições na base de dados."
    },
    {
        titulo: "Autenticação e autorização",
        icone: FaUserLock,
        descricao:
            "Identificar o utilizador e determinar os recursos e operações a que pode aceder.",
        protecao:
            "Verificar a identidade e aplicar permissões no servidor."
    },
    {
        titulo: "Tratamento de exceções",
        icone: FaExclamationTriangle,
        descricao:
            "Detetar e tratar situações anormais durante a execução de uma aplicação.",
        protecao:
            "Utilizar mecanismos de tratamento de exceções e apresentar mensagens adequadas."
    },
    {
        titulo: "Registo de acontecimentos",
        icone: FaFileAlt,
        descricao:
            "Registar acontecimentos relevantes para monitorização, diagnóstico e manutenção.",
        protecao:
            "Utilizar logs com data, hora, nível e mensagem, sem guardar informação confidencial."
    },
    {
        titulo: "Proteção de credenciais",
        icone: FaKey,
        descricao:
            "Proteger palavras-passe, tokens, chaves de acesso e configurações privadas.",
        protecao:
            "Manter os segredos no backend e utilizar configuração protegida."
    }
];


// Componente principal

function SegurancaErros() {

    const [linguagem, setLinguagem] = useState(0);

    const exemploAtual = exemplosLinguagens[linguagem];

    return (
        <Container className="py-4">

            {/* Cabeçalho */}

            <div className="text-center mb-4">

                <FaShieldAlt
                    size={60}
                    color="#247650"
                />

                <h1 className="titulo-principal mt-3">
                    Segurança e tratamento de erros
                </h1>

                <p className="lead">
                    Desenvolver aplicações robustas,
                    fiáveis e seguras
                </p>

            </div>


            {/* 1. APRENDER */}

            <Card className="shadow-sm mb-4">
                <Card.Body>

                    <h2 className="text-success mb-4">
                        1. Aprender
                    </h2>

                    <h4>
                        Segurança no desenvolvimento
                        de aplicações
                    </h4>

                    <p>
                        Uma aplicação não deve apenas
                        funcionar corretamente. Deve
                        também proteger os dados,
                        controlar os acessos e responder
                        adequadamente a situações
                        inesperadas.
                    </p>

                    <Alert variant="success">
                        <strong>
                            Segurança, fiabilidade e
                            qualidade são requisitos
                            fundamentais de um projeto
                            de software.
                        </strong>
                    </Alert>

                    <Row className="g-3 mb-4">

                        {conceitosSeguranca.map(item => {

                            const Icone = item.icone;

                            return (
                                <Col
                                    md={6}
                                    key={item.titulo}
                                >
                                    <Card className="h-100 bg-light">
                                        <Card.Body>

                                            <h5 className="text-success">
                                                <Icone />{" "}
                                                {item.titulo}
                                            </h5>

                                            <p>
                                                {item.descricao}
                                            </p>

                                            <strong>
                                                Boa prática:
                                            </strong>

                                            <p className="mb-0">
                                                {item.protecao}
                                            </p>

                                        </Card.Body>
                                    </Card>
                                </Col>
                            );
                        })}

                    </Row>


                    {/* Segurança por camadas */}

                    <h4 className="mt-4">
                        Segurança por camadas
                    </h4>

                    <Row className="g-3 mb-4 text-center">

                        <Col md={4}>
                            <Card className="h-100 border-success">
                                <Card.Body>

                                    <FaLaptopCode
                                        size={35}
                                        color="#247650"
                                    />

                                    <h5 className="mt-3">
                                        Frontend
                                    </h5>

                                    <p className="mb-0">
                                        Validação de formulários,
                                        feedback e experiência
                                        do utilizador.
                                    </p>

                                </Card.Body>
                            </Card>
                        </Col>

                        <Col md={4}>
                            <Card className="h-100 border-success">
                                <Card.Body>

                                    <FaShieldAlt
                                        size={35}
                                        color="#247650"
                                    />

                                    <h5 className="mt-3">
                                        Backend
                                    </h5>

                                    <p className="mb-0">
                                        Autenticação, autorização,
                                        validação, regras de negócio
                                        e tratamento de erros.
                                    </p>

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

                                    <p className="mb-0">
                                        Restrições, integridade,
                                        transações e permissões
                                        de acesso.
                                    </p>

                                </Card.Body>
                            </Card>
                        </Col>

                    </Row>

                    <Alert variant="warning">
                        A validação realizada no frontend
                        pode ser contornada. O backend
                        deve verificar novamente todos
                        os dados e permissões.
                    </Alert>


                    {/* Tratamento de exceções */}

                    <h4 className="mt-4">
                        Tratamento de exceções
                    </h4>

                    <p>
                        O tratamento de exceções permite
                        responder a erros sem terminar
                        inesperadamente a aplicação.
                    </p>

                    <Table bordered striped responsive>

                        <thead className="table-success">
                            <tr>
                                <th>Instrução</th>
                                <th>Finalidade</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td><code>try</code></td>
                                <td>
                                    Executar código que pode
                                    originar uma exceção.
                                </td>
                            </tr>

                            <tr>
                                <td>
                                    <code>catch / except</code>
                                </td>
                                <td>
                                    Capturar e tratar exceções.
                                </td>
                            </tr>

                            <tr>
                                <td><code>finally</code></td>
                                <td>
                                    Executar tarefas de
                                    finalização e libertação
                                    de recursos.
                                </td>
                            </tr>

                            <tr>
                                <td>
                                    <code>throw / raise</code>
                                </td>
                                <td>
                                    Lançar explicitamente
                                    uma exceção.
                                </td>
                            </tr>
                        </tbody>

                    </Table>


                    {/* Respostas HTTP */}

                    <h4 className="mt-4">
                        Segurança e respostas HTTP
                    </h4>

                    <Table bordered striped responsive>

                        <thead className="table-success">
                            <tr>
                                <th>Código</th>
                                <th>Significado</th>
                                <th>Exemplo</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td className="text-success">
                                    200 OK
                                </td>
                                <td>Pedido bem-sucedido</td>
                                <td>Consulta de produtos</td>
                            </tr>

                            <tr>
                                <td>400 Bad Request</td>
                                <td>Pedido inválido</td>
                                <td>Preço negativo</td>
                            </tr>

                            <tr>
                                <td>401 Unauthorized</td>
                                <td>
                                    Credenciais de autenticação
                                    ausentes ou inválidas
                                </td>
                                <td>Token inválido</td>
                            </tr>

                            <tr>
                                <td>403 Forbidden</td>
                                <td>Acesso proibido</td>
                                <td>Permissões insuficientes</td>
                            </tr>

                            <tr>
                                <td>404 Not Found</td>
                                <td>Recurso inexistente</td>
                                <td>Produto não encontrado</td>
                            </tr>

                            <tr>
                                <td className="text-danger">
                                    500 Internal Server Error
                                </td>
                                <td>Erro interno</td>
                                <td>Exceção inesperada</td>
                            </tr>

                            <tr>
                                <td className="text-danger">
                                    503 Service Unavailable
                                </td>
                                <td>
                                    Serviço temporariamente
                                    indisponível
                                </td>
                                <td>
                                    Falha temporária de ligação
                                    à base de dados
                                </td>
                            </tr>
                        </tbody>

                    </Table>


                    {/* Logging */}

                    <h4 className="mt-4">
                        Registo de acontecimentos — Logging
                    </h4>

                    <Table bordered striped responsive>

                        <thead className="table-success">
                            <tr>
                                <th>Nível</th>
                                <th>Finalidade</th>
                                <th>Exemplo</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td>DEBUG</td>
                                <td>Diagnóstico detalhado</td>
                                <td>Início de uma função</td>
                            </tr>

                            <tr>
                                <td className="text-success">
                                    INFO
                                </td>
                                <td>Funcionamento normal</td>
                                <td>Aplicação iniciada</td>
                            </tr>

                            <tr>
                                <td className="text-warning">
                                    WARNING
                                </td>
                                <td>Situação anormal</td>
                                <td>Dados inválidos</td>
                            </tr>

                            <tr>
                                <td className="text-danger">
                                    ERROR
                                </td>
                                <td>Erro de execução</td>
                                <td>Falha de ligação</td>
                            </tr>

                            <tr>
                                <td className="text-danger">
                                    CRITICAL
                                </td>
                                <td>Falha de elevada gravidade</td>
                                <td>
                                    Serviço essencial indisponível
                                </td>
                            </tr>
                        </tbody>

                    </Table>

                    <pre className="bg-dark text-light p-3 rounded">
                        <code>{`[2026-12-12 16:00:00] INFO Aplicação iniciada.
[2026-12-12 16:01:10] WARNING Dados inválidos.
[2026-12-12 16:02:30] ERROR Falha de ligação à BD.`}</code>
                    </pre>

                    <Alert variant="info">
                        Os ficheiros de log são importantes
                        para testar, manter e diagnosticar
                        aplicações. Nunca devem incluir
                        palavras-passe ou tokens de acesso.
                    </Alert>


                    {/* Proteção de credenciais */}

                    <h4 className="mt-4">
                        Proteção de credenciais
                    </h4>

                    <Row className="g-3 mb-3">

                        <Col md={6}>
                            <Card className="h-100 border-danger">
                                <Card.Body>

                                    <h5 className="text-danger">
                                        Práticas incorretas
                                    </h5>

                                    <ul className="mb-0">
                                        <li>
                                            Credenciais no código
                                            do frontend.
                                        </li>
                                        <li>
                                            Palavras-passe guardadas
                                            em texto simples.
                                        </li>
                                        <li>
                                            Utilização desnecessária
                                            de contas administrativas.
                                        </li>
                                        <li>
                                            Publicação do ficheiro
                                            .env no GitHub.
                                        </li>
                                        <li>
                                            Apresentação de erros
                                            internos ao utilizador.
                                        </li>
                                    </ul>

                                </Card.Body>
                            </Card>
                        </Col>

                        <Col md={6}>
                            <Card className="h-100 border-success">
                                <Card.Body>

                                    <h5 className="text-success">
                                        Boas práticas
                                    </h5>

                                    <ul className="mb-0">
                                        <li>
                                            Segredos protegidos
                                            no backend.
                                        </li>
                                        <li>
                                            Hash de palavras-passe
                                            com Argon2id ou bcrypt.
                                        </li>
                                        <li>
                                            Princípio do menor
                                            privilégio.
                                        </li>
                                        <li>
                                            Utilização de HTTPS.
                                        </li>
                                        <li>
                                            Mensagens de erro
                                            genéricas e logs internos.
                                        </li>
                                    </ul>

                                </Card.Body>
                            </Card>
                        </Col>

                    </Row>

                </Card.Body>
            </Card>


            {/* 2. COMPREENDER */}

            <Card className="shadow-sm mb-4">
                <Card.Body>

                    <h2 className="text-success mb-4">
                        2. Compreender
                    </h2>

                    <h4>
                        <FaCode /> Segurança em diferentes
                        linguagens de programação
                    </h4>

                    <p>
                        Embora a sintaxe seja diferente,
                        os princípios de segurança são
                        comuns às várias tecnologias.
                    </p>

                    <Table bordered striped responsive>

                        <thead className="table-success">
                            <tr>
                                <th>Linguagem</th>
                                <th>Tecnologia</th>
                                <th>Parametrização</th>
                                <th>Exceções</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td>Python</td>
                                <td>mysql-connector-python</td>
                                <td><code>%s</code></td>
                                <td>try / except / finally</td>
                            </tr>

                            <tr>
                                <td>Node.js</td>
                                <td>mysql2</td>
                                <td><code>?</code></td>
                                <td>try / catch / finally</td>
                            </tr>

                            <tr>
                                <td>PHP</td>
                                <td>PDO</td>
                                <td><code>:nome</code></td>
                                <td>try / catch / finally</td>
                            </tr>

                            <tr>
                                <td>C#</td>
                                <td>MySqlConnector</td>
                                <td><code>@nome</code></td>
                                <td>try / catch / finally</td>
                            </tr>

                            <tr>
                                <td>Java</td>
                                <td>JDBC</td>
                                <td><code>?</code></td>
                                <td>try / catch / finally</td>
                            </tr>
                        </tbody>

                    </Table>


                    {/* Seletor de linguagem */}

                    <Card className="bg-light mt-4">
                        <Card.Body>

                            <h5 className="text-success">
                                <FaShieldAlt /> Laboratório
                                multilinguagem
                            </h5>

                            <p>
                                Seleciona uma linguagem para
                                observar um exemplo de acesso
                                seguro à base de dados.
                            </p>

                            <div className="d-flex flex-wrap gap-2 mb-4">

                                {exemplosLinguagens.map(
                                    (item, indice) => (
                                        <Button
                                            key={item.nome}
                                            variant={
                                                linguagem === indice
                                                    ? "success"
                                                    : "outline-success"
                                            }
                                            onClick={() =>
                                                setLinguagem(indice)
                                            }
                                        >
                                            {item.nome}
                                        </Button>
                                    )
                                )}

                            </div>

                            <h5>
                                {exemploAtual.nome}
                            </h5>

                            <p className="text-muted">
                                {exemploAtual.tecnologia}
                            </p>

                            <pre
                                className="bg-dark text-light p-3 rounded"
                                style={{
                                    maxHeight: "550px",
                                    overflow: "auto"
                                }}
                            >
                                <code>
                                    {exemploAtual.codigo}
                                </code>
                            </pre>

                            <Alert variant="success" className="mb-0">
                                Observa a utilização de
                                parâmetros SQL, variáveis
                                de ambiente, tratamento de
                                exceções e libertação
                                de recursos.
                            </Alert>

                        </Card.Body>
                    </Card>

                    <Alert variant="info" className="mt-3 mb-0">
                        <strong>Nota técnica:</strong>{" "}
                        estes exemplos destinam-se à
                        execução num ambiente de
                        desenvolvimento devidamente
                        configurado, com os respetivos
                        conectores e um servidor MySQL
                        ou MariaDB compatível. Não são
                        executados diretamente no navegador.
                    </Alert>

                </Card.Body>
            </Card>


            {/* 3. EXPERIMENTAR */}

            <Card className="shadow-sm mb-4">
                <Card.Body>

                    <h2 className="text-success">
                        3. Experimentar
                    </h2>

                    <p>
                        Explora as seis experiências do
                        Security Lab e observa o
                        comportamento da aplicação.
                    </p>

                    <ol className="mb-0">
                        <li>
                            Executa consultas SQL
                            parametrizadas.
                        </li>
                        <li>
                            Introduz dados válidos e inválidos.
                        </li>
                        <li>
                            Testa diferentes perfis
                            e permissões.
                        </li>
                        <li>
                            Simula situações de erro.
                        </li>
                        <li>
                            Analisa e exporta os logs.
                        </li>
                        <li>
                            Observa as práticas de
                            proteção de credenciais.
                        </li>
                    </ol>

                </Card.Body>
            </Card>

            <SimuladorSeguranca />


            {/* APLICAÇÃO À PAP */}

            <Card className="shadow-sm mb-4">
                <Card.Body>

                    <h2 className="text-success mb-4">
                        <FaLaptopCode /> Aplicação à PAP
                    </h2>

                    <p>
                        A segurança e o tratamento de erros
                        devem ser considerados desde a fase
                        de planeamento de um projeto e não
                        apenas no final da sua implementação.
                    </p>

                    <p>
                        Cada projeto apresenta diferentes
                        necessidades de proteção, validação
                        e controlo de acesso.
                    </p>

                    <Table bordered striped responsive>

                        <thead className="table-success">
                            <tr>
                                <th>Projeto PAP</th>
                                <th>Risco ou problema</th>
                                <th>Medida de proteção</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td>Loja online</td>
                                <td>
                                    Encomendas inválidas
                                    ou stock insuficiente
                                </td>
                                <td>
                                    Validação, transações
                                    e rollback
                                </td>
                            </tr>

                            <tr>
                                <td>Gestão escolar</td>
                                <td>
                                    Acesso indevido a
                                    classificações
                                </td>
                                <td>
                                    Autenticação e
                                    autorização por perfil
                                </td>
                            </tr>

                            <tr>
                                <td>Biblioteca</td>
                                <td>
                                    Empréstimos duplicados
                                </td>
                                <td>
                                    Regras de negócio e
                                    integridade dos dados
                                </td>
                            </tr>

                            <tr>
                                <td>Gestão de reservas</td>
                                <td>
                                    Reservas incompatíveis
                                    ou sobrepostas
                                </td>
                                <td>
                                    Validação e controlo
                                    de concorrência
                                </td>
                            </tr>

                            <tr>
                                <td>Jogo</td>
                                <td>
                                    Manipulação de
                                    pontuações
                                </td>
                                <td>
                                    Validação no servidor
                                </td>
                            </tr>

                            <tr>
                                <td>Gestão de oficina</td>
                                <td>
                                    Perda ou alteração
                                    indevida de registos
                                </td>
                                <td>
                                    Permissões, logs e
                                    cópias de segurança
                                </td>
                            </tr>
                        </tbody>

                    </Table>

                    <Alert variant="success" className="mt-4">

                        <h5>
                            Reflete sobre o teu projeto PAP
                        </h5>

                        <ol className="mb-0">
                            <li>
                                Que dados precisam de
                                proteção especial?
                            </li>
                            <li>
                                Que perfis de utilizador
                                existirão na aplicação?
                            </li>
                            <li>
                                Que operações poderá
                                executar cada perfil?
                            </li>
                            <li>
                                Como serão validados
                                os dados introduzidos?
                            </li>
                            <li>
                                Como serão tratadas
                                as exceções?
                            </li>
                            <li>
                                Que acontecimentos
                                deverão ser registados?
                            </li>
                            <li>
                                Onde serão guardadas
                                as credenciais?
                            </li>
                            <li>
                                Como serão efetuados
                                os testes de segurança?
                            </li>
                        </ol>

                    </Alert>


                    {/* Evidências para a PAP */}

                    <h5 className="mt-4">
                        Evidências a incluir na documentação
                        do projeto
                    </h5>

                    <Table bordered striped responsive>

                        <thead className="table-success">
                            <tr>
                                <th>Elemento</th>
                                <th>Evidência</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td>Validação</td>
                                <td>
                                    Testes com dados
                                    válidos e inválidos
                                </td>
                            </tr>

                            <tr>
                                <td>Controlo de acesso</td>
                                <td>
                                    Matriz de perfis
                                    e permissões
                                </td>
                            </tr>

                            <tr>
                                <td>Tratamento de erros</td>
                                <td>
                                    Código e resultados
                                    dos testes de exceções
                                </td>
                            </tr>

                            <tr>
                                <td>Logging</td>
                                <td>
                                    Exemplo de ficheiro .log
                                    sem dados confidenciais
                                </td>
                            </tr>

                            <tr>
                                <td>Base de dados</td>
                                <td>
                                    Consultas parametrizadas
                                    e restrições de integridade
                                </td>
                            </tr>

                            <tr>
                                <td>Configuração</td>
                                <td>
                                    Ficheiro .env.example
                                    sem credenciais reais
                                </td>
                            </tr>
                        </tbody>

                    </Table>

                    <Alert variant="info" className="mb-0">
                        Os conhecimentos adquiridos no
                        módulo de Técnicas de Deteção e
                        Tratamento de Erros podem ser
                        aplicados diretamente no
                        desenvolvimento da PAP.
                    </Alert>

                </Card.Body>
            </Card>


            {/* 4. AVALIAR CONHECIMENTOS */}

            <Questionario
                titulo="4. Avaliar conhecimentos"
                perguntas={questionarioSegurancaErros}
                tema="Segurança e tratamento de erros"
            />


            {/* Navegação */}

            <Button
                as={Link}
                to="/ligacao-bd"
                variant="outline-success"
                className="mt-3"
            >
                <FaArrowLeft /> Voltar à Ligação a BD
            </Button>

        </Container>
    );
}

export default SegurancaErros;