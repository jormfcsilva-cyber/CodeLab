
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
    FaTable,
    FaServer,
    FaLaptopCode,
    FaArrowLeft
} from "react-icons/fa";

import { Link } from "react-router-dom";

import SimuladorBaseDados
    from "../../components/SimuladorBaseDados";

import Questionario
    from "../../components/Questionario";

import questionarioConceitosFundamentais
    from "../../data/questionarioConceitosFundamentais";

function ConceitosFundamentais() {

    return (

        <Container className="py-4">

            {/* Cabeçalho */}

            <div className="text-center mb-4">

                <FaDatabase size={60} color="#247650" />

                <h1 className="titulo-principal mt-3">
                    Conceitos fundamentais
                </h1>

                <p className="lead">
                    Dados, informação, bases de dados e SGBD.
                </p>

            </div>

            {/* 1. Aprender */}

            <Card className="shadow-sm mb-4">

                <Card.Body>

                    <h2 className="text-success mb-4">
                        1. Aprender
                    </h2>

                    <h4>Dados e informação</h4>

                    <Row className="g-3 mb-4">

                        <Col md={6}>

                            <Card className="h-100 bg-light">

                                <Card.Body>

                                    <h5 className="text-success">
                                        Dados
                                    </h5>

                                    <p>
                                        São valores, factos ou elementos
                                        que representam características
                                        de pessoas, objetos ou acontecimentos.
                                    </p>

                                    <strong>Exemplos:</strong>

                                    <ul className="mt-2">
                                        <li>Ana Silva</li>
                                        <li>17 anos</li>
                                        <li>TGPSI</li>
                                        <li>18 valores</li>
                                    </ul>

                                </Card.Body>

                            </Card>

                        </Col>

                        <Col md={6}>

                            <Card className="h-100 bg-light">

                                <Card.Body>

                                    <h5 className="text-success">
                                        Informação
                                    </h5>

                                    <p>
                                        Resulta da organização,
                                        interpretação e processamento
                                        dos dados, atribuindo-lhes
                                        significado num determinado contexto.
                                    </p>

                                    <strong>Exemplos:</strong>

                                    <ul className="mt-2">
                                        <li>Média das classificações</li>
                                        <li>Número de alunos por curso</li>
                                        <li>Taxa de aprovação</li>
                                        <li>Aluno com melhor classificação</li>
                                    </ul>

                                </Card.Body>

                            </Card>

                        </Col>

                    </Row>

                    <Alert variant="success">

                        <strong>
                            Dados + processamento + contexto = Informação
                        </strong>

                    </Alert>

                    <h4 className="mt-4">
                        O que é uma base de dados?
                    </h4>

                    <p>
                        Uma base de dados é uma coleção organizada
                        de dados relacionados entre si, que permite
                        armazenar, consultar, atualizar e gerir
                        informação de forma eficiente.
                    </p>

                    <h5>Exemplos de utilização</h5>

                    <ul>
                        <li>Gestão de alunos e professores.</li>
                        <li>Gestão de produtos e encomendas.</li>
                        <li>Gestão de clientes e fornecedores.</li>
                        <li>Gestão de livros e empréstimos.</li>
                        <li>Gestão de reservas e pagamentos.</li>
                    </ul>

                    <h4 className="mt-4">
                        <FaServer className="me-2 text-success" />
                        Sistema de Gestão de Bases de Dados
                    </h4>

                    <p>
                        Um Sistema de Gestão de Bases de Dados
                        (SGBD) é um software que permite criar,
                        gerir e manipular bases de dados.
                    </p>

                    <Table bordered striped responsive>

                        <thead className="table-success">
                            <tr>
                                <th>SGBD</th>
                                <th>Características</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td>MySQL</td>
                                <td>
                                    SGBD relacional muito utilizado
                                    em aplicações Web.
                                </td>
                            </tr>

                            <tr>
                                <td>MariaDB</td>
                                <td>
                                    SGBD relacional de código aberto,
                                    derivado do MySQL.
                                </td>
                            </tr>

                            <tr>
                                <td>PostgreSQL</td>
                                <td>
                                    SGBD objeto-relacional de código
                                    aberto.
                                </td>
                            </tr>

                            <tr>
                                <td>SQLite</td>
                                <td>
                                    SGBD relacional incorporado,
                                    sem necessidade de um servidor
                                    independente.
                                </td>
                            </tr>

                            <tr>
                                <td>SQL Server</td>
                                <td>
                                    SGBD relacional desenvolvido
                                    pela Microsoft.
                                </td>
                            </tr>

                        </tbody>

                    </Table>

                    <h5 className="mt-4">
                        Principais funções de um SGBD
                    </h5>

                    <ul>
                        <li>Armazenamento e organização dos dados.</li>
                        <li>Consulta e manipulação dos dados.</li>
                        <li>Controlo da integridade dos dados.</li>
                        <li>Segurança e controlo de acessos.</li>
                        <li>Gestão de transações.</li>
                        <li>Apoio à recuperação dos dados.</li>
                    </ul>

                </Card.Body>

            </Card>

            {/* 2. Compreender */}

            <Card className="shadow-sm mb-4">

                <Card.Body>

                    <h2 className="text-success mb-4">
                        2. Compreender
                    </h2>

                    <h4>
                        <FaTable className="me-2 text-success" />
                        Organização de uma base de dados relacional
                    </h4>

                    <p>
                        Numa base de dados relacional, os dados
                        são organizados em tabelas constituídas
                        por linhas e colunas.
                    </p>

                    <div className="bg-light border rounded p-3 mb-4">

                        <h5 className="text-success">
                            <FaDatabase className="me-2" />
                            Base de dados: Gestão Escolar
                        </h5>

                        <Row className="g-3 mt-2">

                            {[
                                "Alunos",
                                "Professores",
                                "Disciplinas",
                                "Classificações"
                            ].map(tabela => (

                                <Col xs={6} lg={3} key={tabela}>

                                    <Card className="text-center h-100">

                                        <Card.Body>

                                            <FaTable
                                                size={30}
                                                color="#247650"
                                            />

                                            <div className="mt-2">
                                                {tabela}
                                            </div>

                                        </Card.Body>

                                    </Card>

                                </Col>

                            ))}

                        </Row>

                    </div>

                    <h5>Tabela: Alunos</h5>

                    <Table bordered responsive className="text-center">

                        <thead className="table-success">
                            <tr>
                                <th>ID</th>
                                <th>Nome</th>
                                <th>Idade</th>
                                <th>Curso</th>
                            </tr>
                        </thead>

                        <tbody>

                            <tr className="table-warning">
                                <td>1</td>
                                <td>Ana Silva</td>
                                <td>17</td>
                                <td>TGPSI</td>
                            </tr>

                            <tr>
                                <td>2</td>
                                <td>Miguel Santos</td>
                                <td>18</td>
                                <td>TGPSI</td>
                            </tr>

                            <tr>
                                <td>3</td>
                                <td>Beatriz Costa</td>
                                <td>17</td>
                                <td>Multimédia</td>
                            </tr>

                        </tbody>

                    </Table>

                    <Alert variant="warning">
                        A linha destacada a amarelo representa
                        um registo da tabela Alunos.
                    </Alert>

                    <Table bordered striped responsive>

                        <thead className="table-success">
                            <tr>
                                <th>Conceito</th>
                                <th>Descrição</th>
                                <th>Exemplo</th>
                            </tr>
                        </thead>

                        <tbody>

                            <tr>
                                <td>Base de dados</td>
                                <td>Conjunto organizado de dados.</td>
                                <td>Gestão Escolar</td>
                            </tr>

                            <tr>
                                <td>Tabela</td>
                                <td>Estrutura de linhas e colunas.</td>
                                <td>Alunos</td>
                            </tr>

                            <tr>
                                <td>Campo</td>
                                <td>Coluna ou atributo.</td>
                                <td>Nome</td>
                            </tr>

                            <tr>
                                <td>Registo</td>
                                <td>Linha de uma tabela.</td>
                                <td>Dados de Ana Silva</td>
                            </tr>

                            <tr>
                                <td>Valor</td>
                                <td>Dado individual.</td>
                                <td>17</td>
                            </tr>

                            <tr>
                                <td>Chave primária</td>
                                <td>
                                    Identifica univocamente
                                    cada registo.
                                </td>
                                <td>ID</td>
                            </tr>

                        </tbody>

                    </Table>

                    <h4 className="mt-4">
                        Introdução à linguagem SQL
                    </h4>

                    <p>
                        SQL (Structured Query Language) é uma
                        linguagem utilizada para definir,
                        consultar e manipular dados em bases
                        de dados relacionais.
                    </p>

                    <pre className="bg-dark text-light p-3 rounded">
                        <code>{`-- Consultar todos os alunos
SELECT * FROM Alunos;

-- Consultar alunos de TGPSI
SELECT * FROM Alunos
WHERE Curso = 'TGPSI';

-- Contar o número de alunos
SELECT COUNT(*) FROM Alunos;

-- Calcular a média de idades
SELECT AVG(Idade) FROM Alunos;`}</code>
                    </pre>

                    <Alert variant="info">

                        Nos próximos temas vamos aprender
                        a criar tabelas e a executar operações
                        SQL através das linguagens DDL e DML.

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
                        Explora a base de dados de uma escola
                        através do simulador interativo.
                    </p>

                    <ol>
                        <li>
                            Identifica os campos e os registos.
                        </li>

                        <li>
                            Insere um novo aluno.
                        </li>

                        <li>
                            Pesquisa um aluno pelo nome.
                        </li>

                        <li>
                            Observa a alteração dos indicadores.
                        </li>

                        <li>
                            Elimina um registo.
                        </li>

                        <li>
                            Reinicia a base de dados.
                        </li>
                    </ol>

                    <SimuladorBaseDados />

                    <Alert variant="info" className="mt-4">

                        <strong>Nota técnica:</strong> este simulador
                        utiliza arrays de objetos JavaScript e
                        o hook useState do React. Não está ligado
                        a um SGBD real e os dados não são
                        guardados permanentemente.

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
                        A organização dos dados constitui uma
                        etapa fundamental no desenvolvimento
                        de um projeto de software.
                    </p>

                    <p>
                        Antes de começar a programar, é necessário
                        identificar os dados que a aplicação
                        deverá armazenar e gerir.
                    </p>

                    <Table bordered striped responsive>

                        <thead className="table-success">

                            <tr>
                                <th>Projeto PAP</th>
                                <th>Possíveis tabelas</th>
                                <th>Informação a obter</th>
                            </tr>

                        </thead>

                        <tbody>

                            <tr>
                                <td>Loja online</td>
                                <td>
                                    Produtos, Clientes, Encomendas
                                </td>
                                <td>
                                    Vendas, stock e faturação
                                </td>
                            </tr>

                            <tr>
                                <td>Gestão escolar</td>
                                <td>
                                    Alunos, Professores, Disciplinas
                                </td>
                                <td>
                                    Classificações e aproveitamento
                                </td>
                            </tr>

                            <tr>
                                <td>Biblioteca</td>
                                <td>
                                    Livros, Leitores, Empréstimos
                                </td>
                                <td>
                                    Disponibilidade e empréstimos
                                </td>
                            </tr>

                            <tr>
                                <td>Gestão de reservas</td>
                                <td>
                                    Clientes, Serviços, Reservas
                                </td>
                                <td>
                                    Disponibilidade e ocupação
                                </td>
                            </tr>

                            <tr>
                                <td>Jogo</td>
                                <td>
                                    Jogadores, Partidas, Pontuações
                                </td>
                                <td>
                                    Rankings e estatísticas
                                </td>
                            </tr>

                            <tr>
                                <td>Gestão de oficina</td>
                                <td>
                                    Clientes, Veículos, Reparações
                                </td>
                                <td>
                                    Histórico de manutenção
                                </td>
                            </tr>

                        </tbody>

                    </Table>

                    <Alert variant="success" className="mt-4">

                        <h5>Reflete sobre o teu projeto PAP</h5>

                        <ol className="mb-0">
                            <li>
                                Que dados precisas de armazenar?
                            </li>

                            <li>
                                Como poderás organizar esses dados
                                em tabelas?
                            </li>

                            <li>
                                Que campos deverá ter cada tabela?
                            </li>

                            <li>
                                Como identificarás cada registo?
                            </li>

                            <li>
                                Que informação pretendes obter
                                a partir dos dados armazenados?
                            </li>
                        </ol>

                    </Alert>

                </Card.Body>

            </Card>

            {/* 4. Avaliar conhecimentos */}

            <Questionario
                titulo="4. Avaliar conhecimentos"
                perguntas={questionarioConceitosFundamentais}
                tema="Conceitos fundamentais"
            />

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

export default ConceitosFundamentais;
