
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
    FaDatabase,
    FaFileCode,
    FaKey,
    FaLaptopCode,
    FaArrowLeft
} from "react-icons/fa";

import { Link } from "react-router-dom";

import SimuladorSQLDDL from "../../components/SimuladorSQLDDL";
import Questionario from "../../components/Questionario";

import questionarioSQLDDL from "../../data/questionarioSQLDDL";

function SQLDDL() {
    return (
        <Container className="py-4">

            {/* Cabeçalho */}

            <div className="text-center mb-4">
                <FaFileCode
                    size={60}
                    color="#247650"
                />

                <h1 className="titulo-principal mt-3">
                    Linguagem SQL — DDL
                </h1>

                <p className="lead">
                    Data Definition Language
                </p>

                <p>
                    Aprende a criar, alterar e eliminar
                    estruturas de bases de dados.
                </p>
            </div>

            {/* 1. Aprender */}

            <Card className="shadow-sm mb-4">
                <Card.Body>

                    <h2 className="text-success mb-4">
                        1. Aprender
                    </h2>

                    <h4>O que é a linguagem DDL?</h4>

                    <p>
                        A DDL (Data Definition Language) é
                        um subconjunto da linguagem SQL
                        utilizado para definir e modificar
                        a estrutura de uma base de dados.
                    </p>

                    <Alert variant="success">
                        <strong>
                            DDL — Definir a estrutura.
                        </strong>

                        <hr />

                        <strong>
                            DML — Manipular e consultar os dados.
                        </strong>

                        <p className="mb-0 mt-2">
                            Neste curso, as consultas SELECT
                            são estudadas juntamente com a DML.
                        </p>
                    </Alert>

                    <h4 className="mt-4">
                        Principais instruções DDL
                    </h4>

                    <Table bordered striped responsive>
                        <thead className="table-success">
                            <tr>
                                <th>Instrução</th>
                                <th>Finalidade</th>
                                <th>Exemplo</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td><code>CREATE</code></td>
                                <td>Criar estruturas</td>
                                <td>CREATE TABLE</td>
                            </tr>

                            <tr>
                                <td><code>ALTER</code></td>
                                <td>Alterar estruturas</td>
                                <td>ALTER TABLE</td>
                            </tr>

                            <tr>
                                <td><code>DROP</code></td>
                                <td>Eliminar estruturas</td>
                                <td>DROP TABLE</td>
                            </tr>

                            <tr>
                                <td><code>TRUNCATE</code></td>
                                <td>
                                    Eliminar todos os registos,
                                    mantendo a tabela
                                </td>
                                <td>TRUNCATE TABLE</td>
                            </tr>
                        </tbody>
                    </Table>

                    <Alert variant="info">
                        O SQLite não suporta diretamente
                        TRUNCATE TABLE. Em MySQL e MariaDB,
                        esta instrução está disponível.
                    </Alert>

                    <h4 className="mt-4">
                        Tipos de dados
                    </h4>

                    <Table bordered striped responsive>
                        <thead className="table-success">
                            <tr>
                                <th>Tipo</th>
                                <th>Descrição</th>
                                <th>Exemplo</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td>INTEGER</td>
                                <td>Números inteiros</td>
                                <td>25</td>
                            </tr>

                            <tr>
                                <td>VARCHAR(100)</td>
                                <td>Texto de comprimento variável</td>
                                <td>Teclado</td>
                            </tr>

                            <tr>
                                <td>DECIMAL(10,2)</td>
                                <td>Números decimais de precisão fixa em MySQL</td>
                                <td>29.90</td>
                            </tr>

                            <tr>
                                <td>DATE</td>
                                <td>Datas</td>
                                <td>2026-12-11</td>
                            </tr>

                            <tr>
                                <td>BOOLEAN</td>
                                <td>Valores lógicos</td>
                                <td>TRUE / FALSE</td>
                            </tr>

                            <tr>
                                <td>TEXT</td>
                                <td>Texto</td>
                                <td>Descrição de um produto</td>
                            </tr>
                        </tbody>
                    </Table>

                    <Alert variant="info">
                        <strong>Nota técnica:</strong> os tipos
                        de dados e o seu comportamento variam
                        entre SGBD. O SQLite utiliza afinidades
                        de tipos e não impõe automaticamente
                        todos os limites declarados, como
                        VARCHAR(100) ou DECIMAL(10,2).
                    </Alert>

                    <h4 className="mt-4">
                        <FaKey className="text-success me-2" />
                        Restrições de integridade
                    </h4>

                    <Table bordered striped responsive>
                        <thead className="table-success">
                            <tr>
                                <th>Restrição</th>
                                <th>Finalidade</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td>PRIMARY KEY</td>
                                <td>
                                    Identificar univocamente
                                    cada registo.
                                </td>
                            </tr>

                            <tr>
                                <td>FOREIGN KEY</td>
                                <td>
                                    Garantir referências válidas
                                    entre registos.
                                </td>
                            </tr>

                            <tr>
                                <td>NOT NULL</td>
                                <td>Impedir valores NULL.</td>
                            </tr>

                            <tr>
                                <td>UNIQUE</td>
                                <td>
                                    Impedir valores não nulos
                                    duplicados.
                                </td>
                            </tr>

                            <tr>
                                <td>CHECK</td>
                                <td>
                                    Verificar uma condição
                                    de validade.
                                </td>
                            </tr>

                            <tr>
                                <td>DEFAULT</td>
                                <td>
                                    Definir um valor por defeito.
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
                        <FaDatabase className="text-success me-2" />
                        CodeLab Shop
                    </h4>

                    <p>
                        Depois de identificarmos as entidades,
                        os atributos, os relacionamentos e as
                        chaves, podemos implementar o modelo
                        relacional através de instruções SQL.
                    </p>

                    <Row className="g-3 mb-4">
                        <Col md={4}>
                            <Card className="h-100 bg-light">
                                <Card.Body>
                                    <h5 className="text-success">
                                        Clientes
                                    </h5>

                                    <p className="mb-0">
                                        Identificação e contactos
                                        dos clientes.
                                    </p>
                                </Card.Body>
                            </Card>
                        </Col>

                        <Col md={4}>
                            <Card className="h-100 bg-light">
                                <Card.Body>
                                    <h5 className="text-success">
                                        Produtos
                                    </h5>

                                    <p className="mb-0">
                                        Informação sobre produtos,
                                        preços e stock.
                                    </p>
                                </Card.Body>
                            </Card>
                        </Col>

                        <Col md={4}>
                            <Card className="h-100 bg-light">
                                <Card.Body>
                                    <h5 className="text-success">
                                        Encomendas
                                    </h5>

                                    <p className="mb-0">
                                        Registo das encomendas
                                        efetuadas pelos clientes.
                                    </p>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>

                    <h4>Criar a tabela Clientes</h4>

                    <pre className="bg-dark text-light p-3 rounded">
                        <code>{`CREATE TABLE Clientes (
    id INTEGER PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE
);`}</code>
                    </pre>

                    <h4 className="mt-4">
                        Criar a tabela Produtos
                    </h4>

                    <pre className="bg-dark text-light p-3 rounded">
                        <code>{`CREATE TABLE Produtos (
    id INTEGER PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    preco DECIMAL(10,2) NOT NULL
        CHECK (preco >= 0),
    stock INTEGER NOT NULL DEFAULT 0
        CHECK (stock >= 0)
);`}</code>
                    </pre>

                    <h4 className="mt-4">
                        Criar a tabela Encomendas
                    </h4>

                    <pre className="bg-dark text-light p-3 rounded">
                        <code>{`CREATE TABLE Encomendas (
    id INTEGER PRIMARY KEY,
    cliente_id INTEGER NOT NULL,
    data DATE NOT NULL,

    FOREIGN KEY (cliente_id)
        REFERENCES Clientes(id)
);`}</code>
                    </pre>

                    <h4 className="mt-4">
                        Criar uma tabela associativa
                    </h4>

                    <p>
                        Uma encomenda pode incluir vários
                        produtos e um produto pode estar
                        presente em várias encomendas.
                    </p>

                    <pre className="bg-dark text-light p-3 rounded">
                        <code>{`CREATE TABLE DetalhesEncomenda (
    id INTEGER PRIMARY KEY,
    encomenda_id INTEGER NOT NULL,
    produto_id INTEGER NOT NULL,
    quantidade INTEGER NOT NULL
        CHECK (quantidade > 0),

    FOREIGN KEY (encomenda_id)
        REFERENCES Encomendas(id),

    FOREIGN KEY (produto_id)
        REFERENCES Produtos(id),

    UNIQUE (encomenda_id, produto_id)
);`}</code>
                    </pre>

                    <Alert variant="success">
                        A tabela DetalhesEncomenda permite
                        implementar o relacionamento N:M
                        entre Encomendas e Produtos.
                    </Alert>

                    <h4 className="mt-4">
                        Alterar uma tabela
                    </h4>

                    <pre className="bg-dark text-light p-3 rounded">
                        <code>{`ALTER TABLE Clientes
ADD COLUMN telefone VARCHAR(20);

ALTER TABLE Clientes
ADD COLUMN morada VARCHAR(200);`}</code>
                    </pre>

                    <h4 className="mt-4">
                        Alterar o nome de uma tabela
                    </h4>

                    <pre className="bg-dark text-light p-3 rounded">
                        <code>{`ALTER TABLE Produtos
RENAME TO Artigos;`}</code>
                    </pre>

                    <h4 className="mt-4">
                        Eliminar uma tabela
                    </h4>

                    <pre className="bg-dark text-light p-3 rounded">
                        <code>{`DROP TABLE DetalhesEncomenda;`}</code>
                    </pre>

                    <Alert variant="warning">
                        <strong>Atenção:</strong> DROP TABLE
                        elimina a estrutura e os dados da
                        tabela. Antes de executar esta
                        instrução numa base de dados real,
                        verifica as dependências e assegura
                        uma cópia de segurança.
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
                        Utiliza o laboratório SQL para
                        implementar e modificar a estrutura
                        da base de dados CodeLab Shop.
                    </p>

                    <Alert variant="success">
                        <h5>Desafio prático</h5>

                        <ol className="mb-0">
                            <li>
                                Reinicia a base de dados.
                            </li>

                            <li>
                                Cria as tabelas Clientes,
                                Produtos e Encomendas, caso
                                ainda não existam.
                            </li>

                            <li>
                                Cria a tabela DetalhesEncomenda.
                            </li>

                            <li>
                                Identifica as chaves primárias
                                e estrangeiras.
                            </li>

                            <li>
                                Acrescenta o campo morada
                                à tabela Clientes.
                            </li>

                            <li>
                                Cria uma tabela Categorias.
                            </li>

                            <li>
                                Experimenta criar novamente
                                uma tabela existente.
                            </li>

                            <li>
                                Analisa a mensagem de erro
                                devolvida pelo SQLite.
                            </li>

                            <li>
                                Elimina a tabela Categorias.
                            </li>

                            <li>
                                Reinicia a base de dados.
                            </li>
                        </ol>
                    </Alert>

                    <SimuladorSQLDDL />

                    <Alert variant="info" className="mt-4 mb-0">
                        <strong>Nota técnica:</strong> este
                        laboratório utiliza a biblioteca
                        sql.js, que disponibiliza o motor
                        SQLite através de WebAssembly.
                        As instruções SQL são executadas
                        realmente no navegador, numa base
                        de dados em memória. Os dados não
                        são guardados permanentemente.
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
                        A linguagem DDL permite transformar
                        o modelo relacional do teu projeto
                        PAP numa base de dados funcional.
                    </p>

                    <p>
                        Antes de desenvolveres as operações
                        de consulta, inserção, atualização
                        e eliminação de dados, deves definir
                        corretamente a estrutura da base
                        de dados.
                    </p>

                    <Table bordered striped responsive>
                        <thead className="table-success">
                            <tr>
                                <th>Projeto PAP</th>
                                <th>Possíveis tabelas</th>
                                <th>Restrições importantes</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td>Loja online</td>
                                <td>
                                    Produtos, Clientes, Encomendas
                                </td>
                                <td>
                                    Preço e stock não negativos
                                </td>
                            </tr>

                            <tr>
                                <td>Gestão escolar</td>
                                <td>
                                    Alunos, Disciplinas,
                                    Classificacoes
                                </td>
                                <td>
                                    Classificação entre 0 e 20
                                </td>
                            </tr>

                            <tr>
                                <td>Biblioteca</td>
                                <td>
                                    Livros, Leitores, Emprestimos
                                </td>
                                <td>
                                    ISBN único, referências válidas
                                </td>
                            </tr>

                            <tr>
                                <td>Gestão de reservas</td>
                                <td>
                                    Clientes, Servicos, Reservas
                                </td>
                                <td>
                                    Datas obrigatórias
                                </td>
                            </tr>

                            <tr>
                                <td>Jogo</td>
                                <td>
                                    Jogadores, Partidas, Pontuacoes
                                </td>
                                <td>
                                    Pontuações não negativas
                                </td>
                            </tr>

                            <tr>
                                <td>Gestão de oficina</td>
                                <td>
                                    Clientes, Veiculos, Reparacoes
                                </td>
                                <td>
                                    Matrícula única
                                </td>
                            </tr>
                        </tbody>
                    </Table>

                    <h4 className="mt-4">
                        Etapas de implementação
                    </h4>

                    <ol>
                        <li>
                            Rever o modelo
                            Entidade-Relacionamento.
                        </li>

                        <li>
                            Validar o modelo relacional.
                        </li>

                        <li>
                            Escolher o SGBD.
                        </li>

                        <li>
                            Definir os tipos de dados.
                        </li>

                        <li>
                            Criar as tabelas.
                        </li>

                        <li>
                            Definir as chaves primárias
                            e estrangeiras.
                        </li>

                        <li>
                            Implementar as restrições
                            de integridade.
                        </li>

                        <li>
                            Testar a estrutura criada.
                        </li>

                        <li>
                            Guardar o script SQL
                            no repositório do projeto.
                        </li>
                    </ol>

                    <Alert variant="success">
                        <h5>Reflete sobre o teu projeto PAP</h5>

                        <ol className="mb-0">
                            <li>
                                Que tabelas precisas de criar?
                            </li>

                            <li>
                                Que tipos de dados são
                                mais adequados?
                            </li>

                            <li>
                                Quais são as chaves primárias?
                            </li>

                            <li>
                                Que chaves estrangeiras
                                serão necessárias?
                            </li>

                            <li>
                                Que restrições permitem
                                evitar dados inválidos?
                            </li>

                            <li>
                                Consegues criar um script SQL
                                que permita reconstruir toda
                                a estrutura da tua base de dados?
                            </li>
                        </ol>
                    </Alert>

                    <Alert variant="light" className="border">
                        <strong>Boa prática profissional:</strong>
                        {" "}guarda o script de criação da base
                        de dados num ficheiro com extensão
                        .sql e utiliza o GitHub para acompanhar
                        as alterações à estrutura.
                    </Alert>

                </Card.Body>
            </Card>

            {/* 4. Avaliar conhecimentos */}

            <Questionario
                titulo="4. Avaliar conhecimentos"
                perguntas={questionarioSQLDDL}
                tema="Linguagem SQL — DDL"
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

export default SQLDDL;
