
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
    FaTable,
    FaKey,
    FaLink,
    FaShieldAlt,
    FaLaptopCode,
    FaArrowLeft
} from "react-icons/fa";

import { Link } from "react-router-dom";

import SimuladorModeloRelacional
    from "../../components/SimuladorModeloRelacional";

import Questionario
    from "../../components/Questionario";

import questionarioModeloRelacional
    from "../../data/questionarioModeloRelacional";

// Diagrama do modelo relacional
function DiagramaModeloRelacional() {

    const tabelas = [
        {
            x: 10,
            y: 10,
            titulo: "CLIENTES",
            campos: [
                "PK  id_cliente",
                "nome",
                "email",
                "telefone"
            ]
        },
        {
            x: 450,
            y: 10,
            titulo: "ENCOMENDAS",
            campos: [
                "PK  id_encomenda",
                "FK  id_cliente",
                "data",
                "estado"
            ]
        },
        {
            x: 10,
            y: 240,
            titulo: "PRODUTOS",
            campos: [
                "PK  id_produto",
                "designacao",
                "preco",
                "stock"
            ]
        },
        {
            x: 450,
            y: 240,
            titulo: "LINHAS_ENCOMENDA",
            campos: [
                "PK/FK  id_encomenda",
                "PK/FK  id_produto",
                "quantidade",
                "preco_unitario"
            ]
        }
    ];

    return (
        <div className="overflow-auto">

            <svg
                viewBox="0 0 760 420"
                style={{
                    width: "100%",
                    minWidth: "650px",
                    maxWidth: "900px",
                    display: "block",
                    margin: "auto"
                }}
                role="img"
                aria-label="Modelo relacional do CodeLab Shop"
            >

                {/* Relacionamentos */}
                <g
                    stroke="#247650"
                    strokeWidth="2"
                    fill="none"
                >
                    <line x1="310" y1="90"
                        x2="450" y2="90" />

                    <line x1="600" y1="180"
                        x2="600" y2="240" />

                    <line x1="310" y1="320"
                        x2="450" y2="320" />
                </g>

                {/* Cardinalidades */}
                <g
                    fontSize="16"
                    fontWeight="bold"
                    fill="#18543e"
                >
                    <text x="320" y="80">1</text>
                    <text x="430" y="80">N</text>

                    <text x="612" y="198">1</text>
                    <text x="612" y="230">N</text>

                    <text x="320" y="310">1</text>
                    <text x="430" y="310">N</text>
                </g>

                {/* Tabelas */}
                {tabelas.map(tabela => (

                    <g key={tabela.titulo}>

                        <rect
                            x={tabela.x}
                            y={tabela.y}
                            width="300"
                            height="170"
                            rx="8"
                            fill="#f1f8f4"
                            stroke="#247650"
                            strokeWidth="2"
                        />

                        <rect
                            x={tabela.x}
                            y={tabela.y}
                            width="300"
                            height="38"
                            rx="7"
                            fill="#18543e"
                        />

                        <text
                            x={tabela.x + 150}
                            y={tabela.y + 25}
                            textAnchor="middle"
                            fontSize="17"
                            fontWeight="bold"
                            fill="white"
                        >
                            {tabela.titulo}
                        </text>

                        {tabela.campos.map((campo, i) => (

                            <text
                                key={campo}
                                x={tabela.x + 16}
                                y={tabela.y + 65 + i * 28}
                                fontSize="16"
                                fontWeight={
                                    campo.startsWith("PK") ||
                                        campo.startsWith("FK")
                                        ? "bold"
                                        : "normal"
                                }
                                fill={
                                    campo.includes("FK")
                                        ? "#0d6efd"
                                        : "#18543e"
                                }
                            >
                                {campo}
                            </text>

                        ))}

                    </g>

                ))}

            </svg>

            <div className="text-center mt-3">
                <span className="text-success fw-bold me-4">
                    PK — Chave primária
                </span>

                <span className="text-primary fw-bold">
                    FK — Chave estrangeira
                </span>
            </div>

        </div>
    );
}

function ModeloRelacional() {

    return (

        <Container className="py-4">

            {/* Cabeçalho */}
            <div className="text-center mb-4">

                <FaTable size={60} color="#247650" />

                <h1 className="titulo-principal mt-3">
                    Modelo relacional
                </h1>

                <p className="lead">
                    Tabelas, chaves primárias, chaves
                    estrangeiras e normalização.
                </p>

            </div>

            {/* 1. Aprender */}
            <Card className="shadow-sm mb-4">
                <Card.Body>

                    <h2 className="text-success mb-4">
                        1. Aprender
                    </h2>

                    <h4>O que é o modelo relacional?</h4>

                    <p>
                        O modelo relacional organiza os dados
                        em relações, normalmente representadas
                        por tabelas constituídas por linhas
                        e colunas.
                    </p>

                    <p>
                        Foi proposto por Edgar F. Codd, em
                        1970, e constitui a base dos principais
                        sistemas de gestão de bases de dados
                        relacionais.
                    </p>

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
                                <td>Relação</td>
                                <td>Tabela</td>
                                <td>Clientes</td>
                            </tr>
                            <tr>
                                <td>Tuplo</td>
                                <td>Registo ou linha</td>
                                <td>Dados de Ana Silva</td>
                            </tr>
                            <tr>
                                <td>Atributo</td>
                                <td>Campo ou coluna</td>
                                <td>email</td>
                            </tr>
                            <tr>
                                <td>Domínio</td>
                                <td>
                                    Conjunto de valores
                                    admissíveis
                                </td>
                                <td>
                                    Quantidades inteiras
                                    positivas
                                </td>
                            </tr>
                            <tr>
                                <td>Grau</td>
                                <td>Número de atributos</td>
                                <td>4 colunas</td>
                            </tr>
                            <tr>
                                <td>Cardinalidade da relação</td>
                                <td>Número de tuplos</td>
                                <td>3 registos</td>
                            </tr>
                        </tbody>

                    </Table>

                    <Alert variant="info">
                        A cardinalidade de uma relação
                        (número de tuplos) não deve ser
                        confundida com a cardinalidade de
                        um relacionamento no modelo ER.
                    </Alert>

                    <h4 className="mt-4">
                        Domínios e tipos de dados
                    </h4>

                    <p>
                        Cada atributo possui um domínio
                        que define os valores que pode assumir.
                        Na implementação SQL, utilizamos tipos
                        de dados e restrições para representar
                        esses domínios.
                    </p>

                    <Table bordered striped responsive>
                        <thead className="table-success">
                            <tr>
                                <th>Tipo SQL</th>
                                <th>Descrição</th>
                                <th>Exemplo</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>INT</td>
                                <td>Número inteiro</td>
                                <td>25</td>
                            </tr>
                            <tr>
                                <td>VARCHAR(100)</td>
                                <td>Texto de tamanho variável</td>
                                <td>Ana Silva</td>
                            </tr>
                            <tr>
                                <td>DECIMAL(10,2)</td>
                                <td>Número decimal exato</td>
                                <td>149.90</td>
                            </tr>
                            <tr>
                                <td>DATE</td>
                                <td>Data</td>
                                <td>2026-12-01</td>
                            </tr>
                            <tr>
                                <td>BOOLEAN</td>
                                <td>Valor lógico</td>
                                <td>TRUE</td>
                            </tr>
                        </tbody>
                    </Table>

                    <h4 className="mt-4">
                        Chaves no modelo relacional
                    </h4>

                    <Row className="g-3 mb-4">

                        <Col md={6}>
                            <Card className="h-100 bg-light">
                                <Card.Body>

                                    <h5 className="text-success">
                                        <FaKey className="me-2" />
                                        Chave primária (PK)
                                    </h5>

                                    <p>
                                        Identifica univocamente
                                        cada registo de uma tabela.
                                    </p>

                                    <ul>
                                        <li>
                                            Não admite valores
                                            nulos.
                                        </li>
                                        <li>
                                            Não admite chaves
                                            duplicadas.
                                        </li>
                                        <li>
                                            Pode ser simples
                                            ou composta.
                                        </li>
                                    </ul>

                                    <strong>Exemplo:</strong>
                                    {" "}id_cliente

                                </Card.Body>
                            </Card>
                        </Col>

                        <Col md={6}>
                            <Card className="h-100 bg-light">
                                <Card.Body>

                                    <h5 className="text-primary">
                                        <FaLink className="me-2" />
                                        Chave estrangeira (FK)
                                    </h5>

                                    <p>
                                        Referencia uma chave
                                        candidata de uma tabela,
                                        normalmente a chave
                                        primária.
                                    </p>

                                    <ul>
                                        <li>
                                            Estabelece
                                            relacionamentos.
                                        </li>
                                        <li>
                                            Pode admitir valores
                                            repetidos.
                                        </li>
                                        <li>
                                            Pode admitir NULL,
                                            se permitido.
                                        </li>
                                    </ul>

                                    <strong>Exemplo:</strong>
                                    {" "}id_cliente em Encomendas

                                </Card.Body>
                            </Card>
                        </Col>

                    </Row>

                    <h5>Chave primária composta</h5>

                    <p>
                        É constituída por dois ou mais
                        atributos cuja combinação identifica
                        univocamente cada registo.
                    </p>

                    <pre className="bg-dark text-light p-3 rounded">
                        <code>{`LinhasEncomenda

PRIMARY KEY (id_encomenda, id_produto)`}</code>
                    </pre>

                    <h4 className="mt-4">
                        Transformação dos relacionamentos
                    </h4>

                    <Table bordered striped responsive>
                        <thead className="table-success">
                            <tr>
                                <th>Relacionamento</th>
                                <th>Transformação</th>
                                <th>Exemplo</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>1:1</td>
                                <td>
                                    Chave estrangeira com
                                    restrição UNIQUE, num
                                    dos lados.
                                </td>
                                <td>Pessoa — Perfil</td>
                            </tr>
                            <tr>
                                <td>1:N</td>
                                <td>
                                    Chave estrangeira na
                                    tabela do lado N.
                                </td>
                                <td>Cliente — Encomendas</td>
                            </tr>
                            <tr>
                                <td>N:M</td>
                                <td>
                                    Criação de uma tabela
                                    associativa.
                                </td>
                                <td>Encomendas — Produtos</td>
                            </tr>
                        </tbody>
                    </Table>

                    <h4 className="mt-4">
                        <FaShieldAlt className="me-2 text-success" />
                        Regras de integridade
                    </h4>

                    <Table bordered striped responsive>
                        <thead className="table-success">
                            <tr>
                                <th>Regra</th>
                                <th>Descrição</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Integridade de entidade</td>
                                <td>
                                    A chave primária deve
                                    ser única e não nula.
                                </td>
                            </tr>
                            <tr>
                                <td>Integridade referencial</td>
                                <td>
                                    Uma chave estrangeira
                                    não nula deve referenciar
                                    uma chave existente.
                                </td>
                            </tr>
                            <tr>
                                <td>Integridade de domínio</td>
                                <td>
                                    Os valores devem respeitar
                                    os domínios e as restrições
                                    definidos.
                                </td>
                            </tr>
                        </tbody>
                    </Table>

                    <h4 className="mt-4">
                        Introdução à normalização
                    </h4>

                    <p>
                        A normalização é um processo de
                        organização das relações que procura
                        reduzir redundâncias e evitar anomalias
                        de inserção, atualização e eliminação.
                    </p>

                    <Row className="g-3">

                        <Col md={4}>
                            <Card className="h-100 bg-light">
                                <Card.Body>
                                    <h5 className="text-success">
                                        1.ª Forma Normal
                                    </h5>
                                    <strong>1FN</strong>
                                    <p className="mt-2 mb-0">
                                        Cada atributo contém
                                        um valor atómico,
                                        sem grupos repetitivos.
                                    </p>
                                </Card.Body>
                            </Card>
                        </Col>

                        <Col md={4}>
                            <Card className="h-100 bg-light">
                                <Card.Body>
                                    <h5 className="text-success">
                                        2.ª Forma Normal
                                    </h5>
                                    <strong>2FN</strong>
                                    <p className="mt-2 mb-0">
                                        Está na 1FN e os
                                        atributos não primos
                                        dependem da totalidade
                                        de cada chave candidata.
                                    </p>
                                </Card.Body>
                            </Card>
                        </Col>

                        <Col md={4}>
                            <Card className="h-100 bg-light">
                                <Card.Body>
                                    <h5 className="text-success">
                                        3.ª Forma Normal
                                    </h5>
                                    <strong>3FN</strong>
                                    <p className="mt-2 mb-0">
                                        Está na 2FN e, numa
                                        abordagem introdutória,
                                        elimina dependências
                                        transitivas entre
                                        atributos não chave.
                                    </p>
                                </Card.Body>
                            </Card>
                        </Col>

                    </Row>

                    <Alert variant="success" className="mt-3 mb-0">
                        Uma boa modelação facilita a manutenção,
                        a consistência e a evolução de uma
                        base de dados.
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
                        Do modelo ER ao modelo relacional
                    </h4>

                    <p>
                        Vamos transformar o modelo conceptual
                        do CodeLab Shop num conjunto de tabelas
                        relacionadas.
                    </p>

                    <DiagramaModeloRelacional />

                    <h5 className="mt-4">
                        Esquema relacional
                    </h5>

                    <pre className="bg-dark text-light p-3 rounded">
                        <code>{`Clientes (
    id_cliente PK,
    nome,
    email,
    telefone
)

Produtos (
    id_produto PK,
    designacao,
    preco,
    stock
)

Encomendas (
    id_encomenda PK,
    id_cliente FK,
    data,
    estado
)

LinhasEncomenda (
    id_encomenda PK/FK,
    id_produto PK/FK,
    quantidade,
    preco_unitario
)`}</code>
                    </pre>

                    <Alert variant="info">

                        <strong>
                            Relacionamento N:M
                        </strong>

                        <p className="mt-2 mb-0">
                            Uma encomenda pode conter vários
                            produtos e um produto pode estar
                            presente em várias encomendas.
                            A tabela LinhasEncomenda resolve
                            este relacionamento através de
                            duas chaves estrangeiras.
                        </p>

                    </Alert>

                    <h4 className="mt-4">
                        Exemplo prático de normalização
                    </h4>

                    <h5 className="text-danger">
                        Antes da normalização
                    </h5>

                    <Table bordered responsive>
                        <thead className="table-danger">
                            <tr>
                                <th>id_encomenda</th>
                                <th>cliente</th>
                                <th>produtos</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>101</td>
                                <td>Ana Silva</td>
                                <td>Teclado, Rato</td>
                            </tr>
                            <tr>
                                <td>103</td>
                                <td>Ana Silva</td>
                                <td>Rato</td>
                            </tr>
                        </tbody>
                    </Table>

                    <p>
                        Existem vários produtos no mesmo
                        campo e os dados do cliente são
                        repetidos.
                    </p>

                    <h5 className="text-success">
                        Após a normalização
                    </h5>

                    <Row className="g-3">

                        <Col lg={4}>

                            <h6>Clientes</h6>

                            <Table bordered responsive>
                                <thead className="table-success">
                                    <tr>
                                        <th>id_cliente</th>
                                        <th>nome</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>1</td>
                                        <td>Ana Silva</td>
                                    </tr>
                                </tbody>
                            </Table>

                        </Col>

                        <Col lg={4}>

                            <h6>Encomendas</h6>

                            <Table bordered responsive>
                                <thead className="table-success">
                                    <tr>
                                        <th>id_encomenda</th>
                                        <th>id_cliente</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>101</td>
                                        <td>1</td>
                                    </tr>
                                    <tr>
                                        <td>103</td>
                                        <td>1</td>
                                    </tr>
                                </tbody>
                            </Table>

                        </Col>

                        <Col lg={4}>

                            <h6>LinhasEncomenda</h6>

                            <Table bordered responsive>
                                <thead className="table-success">
                                    <tr>
                                        <th>id_encomenda</th>
                                        <th>id_produto</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>101</td>
                                        <td>1</td>
                                    </tr>
                                    <tr>
                                        <td>101</td>
                                        <td>2</td>
                                    </tr>
                                    <tr>
                                        <td>103</td>
                                        <td>2</td>
                                    </tr>
                                </tbody>
                            </Table>

                        </Col>

                    </Row>

                    <h6>Produtos</h6>

                    <Table bordered responsive>
                        <thead className="table-success">
                            <tr>
                                <th>id_produto</th>
                                <th>designacao</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>1</td>
                                <td>Teclado</td>
                            </tr>
                            <tr>
                                <td>2</td>
                                <td>Rato</td>
                            </tr>
                        </tbody>
                    </Table>

                    <Alert variant="success" className="mb-0">
                        Os dados de cada cliente e produto
                        são armazenados separadamente.
                        Os relacionamentos são estabelecidos
                        através das respetivas chaves.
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
                        Explora o modelo relacional do
                        CodeLab Shop e verifica como os dados
                        das diferentes tabelas se relacionam.
                    </p>

                    <Alert variant="success">

                        <strong>Experimenta:</strong>

                        <ol className="mt-2 mb-0">
                            <li>
                                Seleciona a encomenda 101.
                            </li>
                            <li>
                                Identifica o cliente associado.
                            </li>
                            <li>
                                Observa as linhas e os produtos
                                relacionados.
                            </li>
                            <li>
                                Verifica o total da encomenda.
                            </li>
                            <li>
                                Seleciona outras encomendas.
                            </li>
                            <li>
                                Insere uma encomenda para
                                um cliente existente.
                            </li>
                            <li>
                                Tenta inserir uma encomenda
                                para o cliente inexistente 99.
                            </li>
                            <li>
                                Reinicia o simulador.
                            </li>
                        </ol>

                    </Alert>

                    <SimuladorModeloRelacional />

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
                        Antes de implementar uma base de
                        dados em MySQL, MariaDB ou outro SGBD,
                        é fundamental definir corretamente
                        o seu modelo relacional.
                    </p>

                    <Table bordered striped responsive>
                        <thead className="table-success">
                            <tr>
                                <th>Projeto PAP</th>
                                <th>Possíveis tabelas</th>
                                <th>Relacionamento</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Loja online</td>
                                <td>
                                    Clientes, Encomendas,
                                    Produtos, LinhasEncomenda
                                </td>
                                <td>Encomendas — Produtos (N:M)</td>
                            </tr>
                            <tr>
                                <td>Gestão escolar</td>
                                <td>
                                    Alunos, Turmas, Disciplinas,
                                    Inscricoes
                                </td>
                                <td>Turmas — Alunos (1:N)</td>
                            </tr>
                            <tr>
                                <td>Biblioteca</td>
                                <td>
                                    Leitores, Livros,
                                    Emprestimos
                                </td>
                                <td>Leitores — Emprestimos (1:N)</td>
                            </tr>
                            <tr>
                                <td>Gestão de reservas</td>
                                <td>
                                    Clientes, Servicos,
                                    Reservas
                                </td>
                                <td>Clientes — Reservas (1:N)</td>
                            </tr>
                            <tr>
                                <td>Jogo</td>
                                <td>
                                    Jogadores, Partidas,
                                    Participacoes
                                </td>
                                <td>Jogadores — Partidas (N:M)</td>
                            </tr>
                            <tr>
                                <td>Gestão de oficina</td>
                                <td>
                                    Clientes, Veiculos,
                                    Reparacoes
                                </td>
                                <td>Veiculos — Reparacoes (1:N)</td>
                            </tr>
                        </tbody>
                    </Table>

                    <Alert variant="success" className="mt-4">

                        <h5>Reflete sobre o teu projeto PAP</h5>

                        <ol className="mb-0">
                            <li>
                                Já definiste todas as tabelas
                                necessárias?
                            </li>
                            <li>
                                Qual é a chave primária
                                de cada tabela?
                            </li>
                            <li>
                                Que chaves estrangeiras
                                serão necessárias?
                            </li>
                            <li>
                                Existem relacionamentos N:M
                                que necessitam de tabelas
                                associativas?
                            </li>
                            <li>
                                Existem dados desnecessariamente
                                repetidos?
                            </li>
                            <li>
                                Como garantirás a integridade
                                dos dados?
                            </li>
                        </ol>

                    </Alert>

                    <Alert variant="info" className="mb-0">
                        <strong>Próximo desafio:</strong>
                        {" "}
                        Transforma o modelo ER da tua PAP
                        num esquema relacional, identificando
                        todas as chaves primárias e estrangeiras.
                    </Alert>

                </Card.Body>
            </Card>

            {/* 4. Avaliar conhecimentos */}
            <Questionario
                titulo="4. Avaliar conhecimentos"
                perguntas={questionarioModeloRelacional}
                tema="Modelo relacional"
            />

            {/* Navegação */}
            <Button
                as={Link}
                to="/bases-dados"
                variant="outline-success"
                className="mt-4"
            >
                <FaArrowLeft className="me-2" />
                Voltar às Bases de dados
            </Button>

        </Container>
    );
}

export default ModeloRelacional;
