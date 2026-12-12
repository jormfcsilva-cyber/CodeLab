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
    FaTerminal,
    FaDatabase,
    FaSearch,
    FaEdit,
    FaLaptopCode,
    FaArrowLeft
} from "react-icons/fa";

import { Link } from "react-router-dom";

import SimuladorSQLDML
    from "../../components/SimuladorSQLDML";

import Questionario
    from "../../components/Questionario";

import questionarioSQLDML
    from "../../data/questionarioSQLDML";


function SQLDML() {

    return (

        <Container className="py-4">

            {/* Cabeçalho */}

            <div className="text-center mb-4">

                <FaTerminal
                    size={60}
                    color="#247650"
                />

                <h1 className="titulo-principal mt-3">
                    Linguagem SQL — DML
                </h1>

                <p className="lead">
                    Data Manipulation Language
                </p>

                <p>
                    Aprende a consultar, inserir,
                    atualizar e eliminar dados
                    utilizando a linguagem SQL.
                </p>

            </div>


            {/* 1. Aprender */}

            <Card className="shadow-sm mb-4">

                <Card.Body>

                    <h3 className="text-success mb-4">
                        1. Aprender
                    </h3>

                    <h5>O que é a linguagem DML?</h5>

                    <p>
                        A DML (Data Manipulation Language)
                        corresponde ao conjunto de instruções
                        SQL utilizadas para manipular os dados
                        armazenados nas tabelas de uma
                        base de dados.
                    </p>

                    <Row className="g-3 mb-4">

                        <Col md={6}>

                            <Card className="bg-light h-100">

                                <Card.Body>

                                    <h5 className="text-success">
                                        <FaDatabase /> DDL
                                    </h5>

                                    <p>
                                        Define e modifica
                                        a estrutura da base de dados.
                                    </p>

                                    <ul>
                                        <li>CREATE TABLE</li>
                                        <li>ALTER TABLE</li>
                                        <li>DROP TABLE</li>
                                    </ul>

                                </Card.Body>

                            </Card>

                        </Col>

                        <Col md={6}>

                            <Card className="bg-light h-100">

                                <Card.Body>

                                    <h5 className="text-success">
                                        <FaEdit /> DML
                                    </h5>

                                    <p>
                                        Consulta e manipula
                                        os dados armazenados.
                                    </p>

                                    <ul>
                                        <li>SELECT</li>
                                        <li>INSERT</li>
                                        <li>UPDATE</li>
                                        <li>DELETE</li>
                                    </ul>

                                </Card.Body>

                            </Card>

                        </Col>

                    </Row>

                    <Alert variant="success">

                        <strong>DDL:</strong> estrutura.

                        <br />

                        <strong>DML:</strong> dados.

                    </Alert>

                    <p className="small text-muted">
                        Nota: algumas classificações distinguem
                        SELECT das restantes instruções DML,
                        integrando-o na DQL
                        (Data Query Language).
                        Neste módulo, estudamos estas
                        operações em conjunto.
                    </p>


                    <h5 className="mt-4">
                        Principais instruções DML
                    </h5>

                    <Table bordered striped responsive>

                        <thead className="table-success">
                            <tr>
                                <th>Instrução</th>
                                <th>Finalidade</th>
                                <th>Operação CRUD</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td><code>INSERT</code></td>
                                <td>Inserir registos</td>
                                <td>Create</td>
                            </tr>

                            <tr>
                                <td><code>SELECT</code></td>
                                <td>Consultar registos</td>
                                <td>Read</td>
                            </tr>

                            <tr>
                                <td><code>UPDATE</code></td>
                                <td>Atualizar registos</td>
                                <td>Update</td>
                            </tr>

                            <tr>
                                <td><code>DELETE</code></td>
                                <td>Eliminar registos</td>
                                <td>Delete</td>
                            </tr>
                        </tbody>

                    </Table>


                    <h5 className="mt-4">
                        Cláusulas SQL
                    </h5>

                    <Table bordered striped responsive>

                        <thead className="table-success">
                            <tr>
                                <th>Cláusula</th>
                                <th>Finalidade</th>
                            </tr>
                        </thead>

                        <tbody>

                            <tr>
                                <td>FROM</td>
                                <td>Identificar a origem dos dados.</td>
                            </tr>

                            <tr>
                                <td>WHERE</td>
                                <td>Filtrar registos.</td>
                            </tr>

                            <tr>
                                <td>ORDER BY</td>
                                <td>Ordenar resultados.</td>
                            </tr>

                            <tr>
                                <td>GROUP BY</td>
                                <td>Agrupar registos.</td>
                            </tr>

                            <tr>
                                <td>HAVING</td>
                                <td>Filtrar grupos.</td>
                            </tr>

                            <tr>
                                <td>LIMIT</td>
                                <td>Limitar o número de resultados.</td>
                            </tr>

                        </tbody>

                    </Table>


                    <h5 className="mt-4">
                        Operadores de comparação e filtragem
                    </h5>

                    <Table bordered striped responsive>

                        <thead className="table-success">
                            <tr>
                                <th>Operador</th>
                                <th>Significado</th>
                            </tr>
                        </thead>

                        <tbody>

                            <tr>
                                <td>=</td>
                                <td>Igual</td>
                            </tr>

                            <tr>
                                <td>&lt;&gt;</td>
                                <td>Diferente</td>
                            </tr>

                            <tr>
                                <td>&gt; e &lt;</td>
                                <td>Maior e menor</td>
                            </tr>

                            <tr>
                                <td>&gt;= e &lt;=</td>
                                <td>Maior ou igual e menor ou igual</td>
                            </tr>

                            <tr>
                                <td>AND</td>
                                <td>Todas as condições devem ser verdadeiras.</td>
                            </tr>

                            <tr>
                                <td>OR</td>
                                <td>Pelo menos uma condição deve ser verdadeira.</td>
                            </tr>

                            <tr>
                                <td>NOT</td>
                                <td>Negação de uma condição.</td>
                            </tr>

                            <tr>
                                <td>LIKE</td>
                                <td>Pesquisa através de padrões.</td>
                            </tr>

                            <tr>
                                <td>BETWEEN</td>
                                <td>Valores dentro de um intervalo inclusivo.</td>
                            </tr>

                            <tr>
                                <td>IN</td>
                                <td>Valores pertencentes a um conjunto.</td>
                            </tr>

                            <tr>
                                <td>IS NULL</td>
                                <td>Verificar a ausência de um valor.</td>
                            </tr>

                        </tbody>

                    </Table>


                    <h5 className="mt-4">
                        Funções de agregação
                    </h5>

                    <Table bordered striped responsive>

                        <thead className="table-success">
                            <tr>
                                <th>Função</th>
                                <th>Finalidade</th>
                            </tr>
                        </thead>

                        <tbody>

                            <tr>
                                <td>COUNT()</td>
                                <td>Contar registos ou valores.</td>
                            </tr>

                            <tr>
                                <td>SUM()</td>
                                <td>Calcular a soma.</td>
                            </tr>

                            <tr>
                                <td>AVG()</td>
                                <td>Calcular a média.</td>
                            </tr>

                            <tr>
                                <td>MIN()</td>
                                <td>Obter o menor valor.</td>
                            </tr>

                            <tr>
                                <td>MAX()</td>
                                <td>Obter o maior valor.</td>
                            </tr>

                        </tbody>

                    </Table>


                    <h5 className="mt-4">
                        Relacionar tabelas — JOIN
                    </h5>

                    <Table bordered striped responsive>

                        <thead className="table-success">
                            <tr>
                                <th>Tipo de JOIN</th>
                                <th>Descrição</th>
                            </tr>
                        </thead>

                        <tbody>

                            <tr>
                                <td>INNER JOIN</td>
                                <td>
                                    Registos que satisfazem
                                    a condição de junção.
                                </td>
                            </tr>

                            <tr>
                                <td>LEFT JOIN</td>
                                <td>
                                    Todos os registos da tabela
                                    esquerda e os correspondentes
                                    da tabela direita.
                                </td>
                            </tr>

                            <tr>
                                <td>RIGHT JOIN</td>
                                <td>
                                    Todos os registos da tabela
                                    direita e os correspondentes
                                    da tabela esquerda.
                                </td>
                            </tr>

                            <tr>
                                <td>FULL OUTER JOIN</td>
                                <td>
                                    Registos de ambas as tabelas,
                                    incluindo os que não possuem
                                    correspondência.
                                </td>
                            </tr>

                        </tbody>

                    </Table>

                    <Alert variant="info" className="mb-0">

                        A disponibilidade de algumas
                        instruções SQL depende do SGBD
                        e da respetiva versão.

                    </Alert>

                </Card.Body>

            </Card>


            {/* 2. Compreender */}

            <Card className="shadow-sm mb-4">

                <Card.Body>

                    <h3 className="text-success mb-4">
                        2. Compreender
                    </h3>

                    <h5>
                        <FaDatabase className="text-success" />
                        {" "}Base de dados CodeLab Shop
                    </h5>

                    <p>
                        Vamos utilizar a base de dados
                        desenvolvida nos temas anteriores
                        para exemplificar as principais
                        operações SQL.
                    </p>

                    <Row className="g-3 mb-4">

                        {[
                            "Clientes",
                            "Produtos",
                            "Encomendas",
                            "DetalhesEncomenda"
                        ].map(tabela => (

                            <Col xs={6} lg={3} key={tabela}>

                                <Card className="bg-light text-center h-100">

                                    <Card.Body>

                                        <FaDatabase
                                            size={28}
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


                    <h5 className="mt-4">
                        <FaSearch className="text-success" />
                        {" "}Consultar dados — SELECT
                    </h5>

                    <pre className="bg-dark text-light p-3 rounded">
                        <code>{`-- Consultar todos os produtos
SELECT * FROM Produtos;

-- Consultar campos específicos
SELECT nome, preco
FROM Produtos;

-- Consultar produtos disponíveis
SELECT *
FROM Produtos
WHERE stock > 0;

-- Ordenar por preço
SELECT nome, preco
FROM Produtos
ORDER BY preco ASC;`}</code>
                    </pre>


                    <h5 className="mt-4">
                        Inserir dados — INSERT
                    </h5>

                    <pre className="bg-dark text-light p-3 rounded">
                        <code>{`INSERT INTO Produtos
    (nome, preco, stock)
VALUES
    ('Impressora', 89.90, 10);`}</code>
                    </pre>

                    <p>
                        É criado um novo registo
                        na tabela Produtos.
                    </p>


                    <h5 className="mt-4">
                        Atualizar dados — UPDATE
                    </h5>

                    <pre className="bg-dark text-light p-3 rounded">
                        <code>{`UPDATE Produtos
SET preco = 24.90
WHERE id = 1;`}</code>
                    </pre>

                    <p>
                        O preço do produto identificado
                        pelo ID 1 é atualizado.
                    </p>


                    <h5 className="mt-4">
                        Eliminar dados — DELETE
                    </h5>

                    <pre className="bg-dark text-light p-3 rounded">
                        <code>{`DELETE FROM Produtos
WHERE id = 7;`}</code>
                    </pre>

                    <p>
                        A instrução tenta eliminar o produto
                        identificado pelo ID 7, desde que
                        as restrições da base de dados
                        permitam essa operação.
                    </p>

                    <Alert variant="warning">

                        <strong>Atenção:</strong> sem WHERE,
                        UPDATE e DELETE podem afetar
                        todos os registos de uma tabela.

                    </Alert>


                    <h5 className="mt-4">
                        Funções de agregação
                    </h5>

                    <pre className="bg-dark text-light p-3 rounded">
                        <code>{`-- Número de produtos
SELECT COUNT(*) AS total
FROM Produtos;

-- Total de unidades em stock
SELECT SUM(stock) AS total_stock
FROM Produtos;

-- Preço médio dos produtos
SELECT ROUND(AVG(preco), 2) AS preco_medio
FROM Produtos;

-- Preços mínimo e máximo
SELECT MIN(preco) AS minimo,
       MAX(preco) AS maximo
FROM Produtos;`}</code>
                    </pre>


                    <h5 className="mt-4">
                        Consultas com várias tabelas
                    </h5>

                    <pre className="bg-dark text-light p-3 rounded">
                        <code>{`SELECT e.id AS encomenda,
       c.nome AS cliente
FROM Encomendas e
INNER JOIN Clientes c
    ON e.cliente_id = c.id;`}</code>
                    </pre>

                    <p>
                        Através da chave estrangeira
                        cliente_id, podemos associar cada
                        encomenda ao respetivo cliente.
                    </p>


                    <h5 className="mt-4">
                        Agrupar e filtrar resultados
                    </h5>

                    <pre className="bg-dark text-light p-3 rounded">
                        <code>{`SELECT c.nome,
       COUNT(e.id) AS total_encomendas
FROM Clientes c
LEFT JOIN Encomendas e
    ON c.id = e.cliente_id
GROUP BY c.id, c.nome
HAVING COUNT(e.id) >= 2
ORDER BY total_encomendas DESC;`}</code>
                    </pre>

                    <p>
                        Esta consulta identifica os clientes
                        que possuem pelo menos duas encomendas.
                    </p>

                    <Alert variant="success" className="mb-0">

                        A linguagem SQL permite transformar
                        os dados armazenados em informação
                        útil para a tomada de decisões.

                    </Alert>

                </Card.Body>

            </Card>


            {/* 3. Experimentar */}

            <Card className="shadow-sm mb-4">

                <Card.Body>

                    <h3 className="text-success mb-3">
                        3. Experimentar
                    </h3>

                    <p>
                        Utiliza o laboratório SQL para executar
                        instruções reais sobre a base de dados
                        CodeLab Shop.
                    </p>

                    <ol>
                        <li>
                            Seleciona um exemplo SQL.
                        </li>
                        <li>
                            Analisa a instrução apresentada.
                        </li>
                        <li>
                            Executa a instrução.
                        </li>
                        <li>
                            Observa os resultados obtidos.
                        </li>
                        <li>
                            Altera a instrução e volta a executar.
                        </li>
                        <li>
                            Experimenta operações inválidas.
                        </li>
                        <li>
                            Reinicia a base de dados quando necessário.
                        </li>
                    </ol>

                    <Alert variant="info" className="mb-0">

                        O laboratório executa SQL real através
                        do motor SQLite. Podes escrever as tuas
                        próprias instruções e experimentar
                        diferentes soluções.

                    </Alert>

                </Card.Body>

            </Card>

            <SimuladorSQLDML />


            {/* Desafios práticos */}

            <Card className="shadow-sm mb-4">

                <Card.Body>

                    <h4 className="text-success mb-3">
                        Desafios SQL
                    </h4>

                    <p>
                        Tenta resolver os seguintes desafios
                        utilizando o editor SQL do laboratório.
                    </p>

                    <Table bordered striped responsive>

                        <thead className="table-success">
                            <tr>
                                <th>N.º</th>
                                <th>Desafio</th>
                                <th>Conceito</th>
                            </tr>
                        </thead>

                        <tbody>

                            <tr>
                                <td>1</td>
                                <td>
                                    Apresentar os produtos
                                    com preço inferior a 50 €.
                                </td>
                                <td>WHERE</td>
                            </tr>

                            <tr>
                                <td>2</td>
                                <td>
                                    Apresentar os produtos
                                    sem stock.
                                </td>
                                <td>WHERE</td>
                            </tr>

                            <tr>
                                <td>3</td>
                                <td>
                                    Apresentar os três produtos
                                    mais caros.
                                </td>
                                <td>ORDER BY / LIMIT</td>
                            </tr>

                            <tr>
                                <td>4</td>
                                <td>
                                    Calcular o valor total
                                    dos produtos em stock.
                                </td>
                                <td>SUM</td>
                            </tr>

                            <tr>
                                <td>5</td>
                                <td>
                                    Apresentar as encomendas
                                    e os nomes dos clientes.
                                </td>
                                <td>INNER JOIN</td>
                            </tr>

                            <tr>
                                <td>6</td>
                                <td>
                                    Identificar os clientes
                                    sem encomendas.
                                </td>
                                <td>LEFT JOIN / IS NULL</td>
                            </tr>

                            <tr>
                                <td>7</td>
                                <td>
                                    Aumentar em 5 unidades
                                    o stock do produto com ID 1.
                                </td>
                                <td>UPDATE</td>
                            </tr>

                            <tr>
                                <td>8</td>
                                <td>
                                    Inserir um produto e
                                    posteriormente eliminá-lo.
                                </td>
                                <td>INSERT / DELETE</td>
                            </tr>

                        </tbody>

                    </Table>

                    <Alert variant="success" className="mb-0">

                        Antes de consultar uma solução,
                        experimenta construir a tua própria
                        instrução SQL.

                    </Alert>

                </Card.Body>

            </Card>


            {/* Aplicação à PAP */}

            <Card className="shadow-sm mb-4">

                <Card.Body>

                    <h3 className="text-success mb-4">

                        <FaLaptopCode /> Aplicação à PAP

                    </h3>

                    <p>
                        A linguagem SQL constitui uma
                        ferramenta fundamental no
                        desenvolvimento de aplicações
                        que utilizam bases de dados.
                    </p>

                    <p>
                        As operações CRUD implementadas
                        numa aplicação correspondem
                        frequentemente a instruções DML
                        executadas através de uma ligação
                        à base de dados.
                    </p>

                    <Table bordered striped responsive>

                        <thead className="table-success">
                            <tr>
                                <th>Projeto PAP</th>
                                <th>Funcionalidade</th>
                                <th>SQL</th>
                            </tr>
                        </thead>

                        <tbody>

                            <tr>
                                <td>Loja online</td>
                                <td>Consultar produtos</td>
                                <td>SELECT</td>
                            </tr>

                            <tr>
                                <td>Gestão escolar</td>
                                <td>Registar um aluno</td>
                                <td>INSERT</td>
                            </tr>

                            <tr>
                                <td>Biblioteca</td>
                                <td>Atualizar disponibilidade</td>
                                <td>UPDATE</td>
                            </tr>

                            <tr>
                                <td>Gestão de reservas</td>
                                <td>Eliminar uma reserva</td>
                                <td>DELETE</td>
                            </tr>

                            <tr>
                                <td>Jogo</td>
                                <td>Apresentar um ranking</td>
                                <td>SELECT / ORDER BY</td>
                            </tr>

                            <tr>
                                <td>Gestão de oficina</td>
                                <td>Consultar histórico de reparações</td>
                                <td>JOIN</td>
                            </tr>

                            <tr>
                                <td>Gestão comercial</td>
                                <td>Calcular totais de vendas</td>
                                <td>SUM / GROUP BY</td>
                            </tr>

                        </tbody>

                    </Table>


                    <h5 className="mt-4">
                        Boas práticas no desenvolvimento
                    </h5>

                    <ul>
                        <li>
                            Validar os dados introduzidos
                            pelo utilizador.
                        </li>

                        <li>
                            Utilizar consultas parametrizadas
                            para prevenir SQL Injection.
                        </li>

                        <li>
                            Confirmar operações de eliminação.
                        </li>

                        <li>
                            Respeitar a integridade referencial.
                        </li>

                        <li>
                            Tratar os erros devolvidos pelo SGBD.
                        </li>

                        <li>
                            Utilizar transações em operações
                            que devem ser executadas em conjunto.
                        </li>

                        <li>
                            Evitar executar UPDATE e DELETE
                            sem verificar a condição WHERE.
                        </li>
                    </ul>


                    <Alert variant="success" className="mt-4 mb-0">

                        <h5>
                            Reflete sobre o teu projeto PAP
                        </h5>

                        <ol className="mb-0">

                            <li>
                                Que dados precisas de consultar?
                            </li>

                            <li>
                                Que registos serão inseridos
                                pelos utilizadores?
                            </li>

                            <li>
                                Que informações poderão
                                ser atualizadas?
                            </li>

                            <li>
                                Que operações de eliminação
                                deverão ser permitidas?
                            </li>

                            <li>
                                Que consultas necessitam
                                de relacionar várias tabelas?
                            </li>

                            <li>
                                Que indicadores ou estatísticas
                                pretendes apresentar?
                            </li>

                            <li>
                                Como garantirás a segurança
                                e a integridade dos dados?
                            </li>

                        </ol>

                    </Alert>

                </Card.Body>

            </Card>


            {/* 4. Avaliar conhecimentos */}

            <Questionario
                titulo="4. Avaliar conhecimentos"
                perguntas={questionarioSQLDML}
                tema="Linguagem SQL — DML"
            />


            <Button
                as={Link}
                to="/bases-dados"
                variant="outline-success"
                className="mt-3"
            >

                <FaArrowLeft /> Voltar às Bases de dados

            </Button>

        </Container>

    );
}

export default SQLDML;