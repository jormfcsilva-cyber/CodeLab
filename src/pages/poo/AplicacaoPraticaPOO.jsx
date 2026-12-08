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
    FaLaptopCode,
    FaShoppingCart,
    FaCubes,
    FaLock,
    FaSitemap,
    FaRandom,
    FaLaptop,
    FaTshirt,
    FaBook,
    FaDatabase,
    FaServer,
    FaArrowLeft,
    FaCheckCircle
} from "react-icons/fa";

import { Link } from "react-router-dom";

import SimuladorLoja from "../../components/SimuladorLoja";
import Questionario from "../../components/Questionario";
import questionarioAplicacaoPOO from "../../data/questionarioAplicacaoPOO";


// Diagrama de classes simplificado

function DiagramaProdutos() {

    const categorias = [
        {
            nome: "Eletronica",
            icone: FaLaptop,
            atributo: "- garantia : int",
            desconto: "5%"
        },
        {
            nome: "Roupa",
            icone: FaTshirt,
            atributo: "- tamanho : string",
            desconto: "15%"
        },
        {
            nome: "Livro",
            icone: FaBook,
            atributo: "- autor : string",
            desconto: "10%"
        }
    ];

    return (

        <div className="my-4">

            <h5 className="text-success text-center mb-3">
                Arquitetura de classes
            </h5>

            <Card
                className="mx-auto border-success"
                style={{ maxWidth: "330px" }}
            >

                <Card.Header className="bg-success text-white text-center">

                    <strong>Produto</strong>

                    <div className="small">
                        Superclasse
                    </div>

                </Card.Header>

                <Card.Body>

                    <div className="font-monospace small">

                        <div>- id : int</div>
                        <div>- nome : string</div>
                        <div>- preco : number</div>
                        <div>- stock : int</div>

                        <hr />

                        <div>+ consultarDados()</div>
                        <div>+ calcularDesconto()</div>
                        <div>+ calcularPrecoFinal()</div>
                        <div>+ vender(quantidade)</div>
                        <div>+ reporStock(quantidade)</div>

                    </div>

                </Card.Body>

            </Card>

            <svg
                viewBox="0 0 600 65"
                width="100%"
                height="65"
                preserveAspectRatio="none"
                className="d-none d-md-block"
                aria-hidden="true"
            >

                <g
                    stroke="#247650"
                    strokeWidth="2"
                    fill="none"
                >

                    <path d="M100 65 V35 H500 V65" />

                    <path d="M300 65 V15" />

                    <polygon
                        points="300,1 290,15 310,15"
                        fill="white"
                    />

                </g>

            </svg>

            <Row className="g-3">

                {categorias.map(categoria => {

                    const Icone = categoria.icone;

                    return (

                        <Col
                            key={categoria.nome}
                            xs={12}
                            md={4}
                        >

                            <Card className="h-100 border-success">

                                <Card.Header className="text-center bg-light">

                                    <Icone
                                        size={35}
                                        color="#247650"
                                        className="my-2"
                                    />

                                    <h5 className="text-success">
                                        {categoria.nome}
                                    </h5>

                                </Card.Header>

                                <Card.Body className="text-center">

                                    <p className="font-monospace small">
                                        {categoria.atributo}
                                    </p>

                                    <hr />

                                    <p className="font-monospace small">
                                        + calcularDesconto()
                                    </p>

                                    <h3 className="text-success">
                                        {categoria.desconto}
                                    </h3>

                                    <p className="text-muted mb-0">
                                        Desconto
                                    </p>

                                </Card.Body>

                            </Card>

                        </Col>

                    );
                })}

            </Row>

            <p className="text-muted text-center small mt-3">

                As subclasses reutilizam os métodos da classe
                Produto e redefinem o cálculo do desconto.

            </p>

        </div>

    );
}


// Página Aplicação prática da POO

function AplicacaoPraticaPOO() {

    const pilares = [
        {
            titulo: "Abstração",
            icone: FaCubes,
            descricao:
                "Representação das características essenciais de um produto."
        },
        {
            titulo: "Encapsulamento",
            icone: FaLock,
            descricao:
                "Proteção dos atributos privados e validação das operações."
        },
        {
            titulo: "Herança",
            icone: FaSitemap,
            descricao:
                "Reutilização das funcionalidades da classe Produto."
        },
        {
            titulo: "Polimorfismo",
            icone: FaRandom,
            descricao:
                "Aplicação de diferentes descontos através de um método comum."
        }
    ];

    return (

        <Container className="py-4">

            {/* Cabeçalho */}

            <div className="text-center mb-4">

                <FaLaptopCode
                    size={60}
                    color="#247650"
                />

                <h1 className="titulo-principal mt-3">

                    Aplicação prática da POO

                </h1>

                <p className="lead">

                    Consolidar conhecimentos através
                    de um projeto de software

                </p>

            </div>


            {/* 1. Aprender */}

            <Card className="shadow-sm mb-4">

                <Card.Body>

                    <h3 className="titulo-principal">
                        1. Aprender
                    </h3>

                    <h4 className="text-success mt-3">

                        <FaShoppingCart className="me-2" />

                        CodeLab Shop

                    </h4>

                    <p>

                        O CodeLab Shop é um miniprojeto
                        de gestão de produtos que integra
                        os conceitos estudados ao longo
                        do módulo de Programação Orientada
                        a Objetos.

                    </p>

                    <p>

                        A aplicação permite criar produtos,
                        consultar o catálogo, calcular descontos,
                        realizar vendas, repor stock e consultar
                        o histórico de vendas.

                    </p>

                    <h5 className="mt-4">

                        Os quatro pilares da POO

                    </h5>

                    <Row className="g-3 my-3">

                        {pilares.map(pilar => {

                            const Icone = pilar.icone;

                            return (

                                <Col
                                    key={pilar.titulo}
                                    xs={12}
                                    md={6}
                                    lg={3}
                                >

                                    <Card className="h-100 border-success">

                                        <Card.Body className="text-center">

                                            <Icone
                                                size={35}
                                                color="#247650"
                                                className="mb-3"
                                            />

                                            <h5 className="text-success">

                                                {pilar.titulo}

                                            </h5>

                                            <p className="mb-0">

                                                {pilar.descricao}

                                            </p>

                                        </Card.Body>

                                    </Card>

                                </Col>

                            );
                        })}

                    </Row>

                    <DiagramaProdutos />

                    <h5>Regras de negócio</h5>

                    <Table bordered responsive hover>

                        <thead className="table-success">

                            <tr>
                                <th>Categoria</th>
                                <th>Atributo específico</th>
                                <th>Desconto</th>
                            </tr>

                        </thead>

                        <tbody>

                            <tr>
                                <td>Eletrónica</td>
                                <td>Garantia</td>
                                <td>5%</td>
                            </tr>

                            <tr>
                                <td>Roupa</td>
                                <td>Tamanho</td>
                                <td>15%</td>
                            </tr>

                            <tr>
                                <td>Livro</td>
                                <td>Autor</td>
                                <td>10%</td>
                            </tr>

                        </tbody>

                    </Table>

                    <Alert variant="info">

                        Os descontos são fictícios e foram
                        definidos para demonstrar o funcionamento
                        do polimorfismo.

                    </Alert>

                    <h5 className="mt-4">
                        Validação das operações
                    </h5>

                    <ul>
                        <li>O nome do produto é obrigatório.</li>
                        <li>O preço deve ser positivo.</li>
                        <li>O stock deve ser um inteiro não negativo.</li>
                        <li>A quantidade de venda deve ser positiva e inteira.</li>
                        <li>Não é permitido vender acima do stock disponível.</li>
                        <li>A eliminação de produtos exige confirmação.</li>
                    </ul>

                </Card.Body>

            </Card>


            {/* 2. Compreender */}

            <Card className="shadow-sm mb-4">

                <Card.Body>

                    <h3 className="titulo-principal">
                        2. Compreender
                    </h3>

                    <p>

                        O exemplo seguinte apresenta uma versão
                        simplificada da lógica de negócio
                        do CodeLab Shop em Python.

                    </p>

                    <pre className="bg-dark text-light p-3 rounded">

                        <code>{`import math

# Superclasse

class Produto:

    def __init__(self, nome, preco, stock):

        if not isinstance(nome, str) or not nome.strip():
            raise ValueError("Nome inválido.")

        if not math.isfinite(preco) or preco <= 0:
            raise ValueError("Preço inválido.")

        if type(stock) is not int or stock < 0:
            raise ValueError("Stock inválido.")

        self.__nome = nome.strip()
        self.__preco = preco
        self.__stock = stock

    def consultarNome(self):
        return self.__nome

    def consultarStock(self):
        return self.__stock

    def calcularDesconto(self):
        return 0

    def calcularPrecoFinal(self):
        return round(
            self.__preco * (1 - self.calcularDesconto()),
            2
        )

    def vender(self, quantidade):

        if type(quantidade) is not int or quantidade <= 0:
            return False

        if quantidade > self.__stock:
            return False

        self.__stock -= quantidade
        return True

    def reporStock(self, quantidade):

        if type(quantidade) is not int or quantidade <= 0:
            return False

        self.__stock += quantidade
        return True


# Subclasses

class Eletronica(Produto):

    def calcularDesconto(self):
        return 0.05


class Roupa(Produto):

    def calcularDesconto(self):
        return 0.15


class Livro(Produto):

    def calcularDesconto(self):
        return 0.10


# Criar objetos

produtos = [
    Eletronica("Computador portátil", 799, 5),
    Roupa("T-shirt CodeLab", 25, 10),
    Livro("Programação em Python", 30, 8)
]


# Chamada polimórfica

for produto in produtos:

    print(
        produto.consultarNome(),
        f"{produto.calcularPrecoFinal():.2f} euros"
    )


# Efetuar uma venda

print(produtos[0].vender(2))
print(produtos[0].consultarStock())


# Tentar vender acima do stock

print(produtos[0].vender(100))
print(produtos[0].consultarStock())`}</code>

                    </pre>

                    <h5>Resultado da execução</h5>

                    <pre className="bg-light border p-3 rounded">

                        <code>{`Computador portátil 759.05 euros
T-shirt CodeLab 21.25 euros
Programação em Python 27.00 euros
True
3
False
3`}</code>

                    </pre>

                    <h5 className="mt-4">

                        Polimorfismo em JavaScript

                    </h5>

                    <p>

                        Na aplicação React, o cálculo do preço
                        final é realizado através de classes
                        JavaScript.

                    </p>

                    <pre className="bg-dark text-light p-3 rounded">

                        <code>{`calcularPrecoFinal() {

    const precoFinal =
        this.#preco * (1 - this.calcularDesconto());

    return Math.round(precoFinal * 100) / 100;
}`}</code>

                    </pre>

                    <Alert variant="success">

                        O método calcularPrecoFinal() está
                        implementado na superclasse Produto.

                        Contudo, o método calcularDesconto()
                        é redefinido nas subclasses, permitindo
                        obter diferentes resultados.

                    </Alert>

                    <h5 className="mt-4">

                        Integração entre POO e React

                    </h5>

                    <Table bordered responsive hover>

                        <thead className="table-success">

                            <tr>
                                <th>Conceito</th>
                                <th>Aplicação</th>
                            </tr>

                        </thead>

                        <tbody>

                            <tr>
                                <td>Classes JavaScript</td>
                                <td>Lógica de negócio</td>
                            </tr>

                            <tr>
                                <td>Componentes React</td>
                                <td>Interface com o utilizador</td>
                            </tr>

                            <tr>
                                <td>useState</td>
                                <td>Gestão do estado</td>
                            </tr>

                            <tr>
                                <td>map()</td>
                                <td>Apresentação dos produtos</td>
                            </tr>

                            <tr>
                                <td>reduce()</td>
                                <td>Cálculo dos indicadores</td>
                            </tr>

                            <tr>
                                <td>filter()</td>
                                <td>Eliminação de produtos</td>
                            </tr>

                            <tr>
                                <td>try...catch</td>
                                <td>Tratamento de exceções</td>
                            </tr>

                            <tr>
                                <td>React Bootstrap</td>
                                <td>Interface responsiva</td>
                            </tr>

                        </tbody>

                    </Table>

                </Card.Body>

            </Card>


            {/* 3. Experimentar */}

            <Card className="shadow-sm mb-4">

                <Card.Body>

                    <h3 className="titulo-principal">

                        3. Experimentar

                    </h3>

                    <p>

                        Explora a aplicação CodeLab Shop
                        e verifica como os conceitos da POO
                        são utilizados num projeto funcional.

                    </p>

                    <Alert variant="light" className="border">

                        <h5 className="text-success">

                            Desafio prático

                        </h5>

                        <ol className="mb-0">

                            <li>
                                Consulta os produtos do catálogo inicial.
                            </li>

                            <li>
                                Compara os descontos das três categorias.
                            </li>

                            <li>
                                Adiciona um novo produto.
                            </li>

                            <li>
                                Efetua uma venda de duas unidades.
                            </li>

                            <li>
                                Tenta vender acima do stock disponível.
                            </li>

                            <li>
                                Repõe uma determinada quantidade de stock.
                            </li>

                            <li>
                                Analisa os indicadores e o histórico de vendas.
                            </li>

                            <li>
                                Elimina um produto do catálogo.
                            </li>

                            <li>
                                Observa o resultado das chamadas polimórficas.
                            </li>

                            <li>
                                Reinicia a aplicação.
                            </li>

                        </ol>

                    </Alert>

                    <SimuladorLoja />

                </Card.Body>

            </Card>


            {/* Aplicação à PAP */}

            <Card className="shadow-sm border-success mb-4">

                <Card.Body>

                    <h4 className="text-success">

                        <FaLaptopCode className="me-2" />

                        Aplicação à PAP

                    </h4>

                    <p>

                        O CodeLab Shop constitui um exemplo
                        de como uma aplicação pode evoluir
                        progressivamente para um projeto
                        de software mais completo.

                    </p>

                    <Row className="g-3 my-3">

                        <Col md={4}>

                            <Card className="h-100 border-success">

                                <Card.Body className="text-center">

                                    <FaLaptop
                                        size={40}
                                        color="#247650"
                                        className="mb-3"
                                    />

                                    <h5>Frontend</h5>

                                    <p className="text-muted">

                                        React JS

                                    </p>

                                    <p className="mb-0">

                                        Interface, formulários,
                                        catálogo e indicadores.

                                    </p>

                                </Card.Body>

                            </Card>

                        </Col>

                        <Col md={4}>

                            <Card className="h-100 border-primary">

                                <Card.Body className="text-center">

                                    <FaServer
                                        size={40}
                                        className="text-primary mb-3"
                                    />

                                    <h5>Backend</h5>

                                    <p className="text-muted">

                                        Node.js / Express

                                    </p>

                                    <p className="mb-0">

                                        API REST, validações
                                        e lógica de negócio.

                                    </p>

                                </Card.Body>

                            </Card>

                        </Col>

                        <Col md={4}>

                            <Card className="h-100 border-warning">

                                <Card.Body className="text-center">

                                    <FaDatabase
                                        size={40}
                                        className="text-warning mb-3"
                                    />

                                    <h5>Base de dados</h5>

                                    <p className="text-muted">

                                        MySQL / MariaDB

                                    </p>

                                    <p className="mb-0">

                                        Armazenamento de produtos,
                                        categorias e vendas.

                                    </p>

                                </Card.Body>

                            </Card>

                        </Col>

                    </Row>

                    <h5 className="mt-4">

                        Possíveis evoluções do projeto

                    </h5>

                    <Table bordered responsive hover>

                        <thead className="table-success">

                            <tr>
                                <th>Funcionalidade</th>
                                <th>Objetivo</th>
                            </tr>

                        </thead>

                        <tbody>

                            <tr>
                                <td>Base de dados relacional</td>
                                <td>Persistência dos dados</td>
                            </tr>

                            <tr>
                                <td>API REST</td>
                                <td>Comunicação entre frontend e backend</td>
                            </tr>

                            <tr>
                                <td>Autenticação</td>
                                <td>Controlo de acesso à aplicação</td>
                            </tr>

                            <tr>
                                <td>Pesquisa e filtros</td>
                                <td>Consulta eficiente do catálogo</td>
                            </tr>

                            <tr>
                                <td>Edição de produtos</td>
                                <td>Completar as operações CRUD</td>
                            </tr>

                            <tr>
                                <td>Relatórios e gráficos</td>
                                <td>Análise de vendas e stock</td>
                            </tr>

                            <tr>
                                <td>Git e GitHub</td>
                                <td>Controlo de versões e documentação</td>
                            </tr>

                            <tr>
                                <td>Testes de software</td>
                                <td>Validação e qualidade da aplicação</td>
                            </tr>

                        </tbody>

                    </Table>

                    <Alert variant="warning">

                        Nesta versão, os dados são armazenados
                        temporariamente em memória.

                        A integração com uma base de dados
                        constitui uma evolução futura do projeto.

                    </Alert>

                    <Alert variant="success" className="mb-0">

                        <strong>Para refletir:</strong>{" "}

                        Como poderias aplicar os quatro pilares
                        da POO ao teu projeto PAP?

                        Que classes, atributos e métodos seriam
                        necessários para desenvolver a tua aplicação?

                    </Alert>

                </Card.Body>

            </Card>


            {/* 4. Avaliar conhecimentos */}

            <Questionario
                titulo="4. Avaliar conhecimentos"
                perguntas={questionarioAplicacaoPOO}
                tema="Aplicação prática da POO"
            />


            {/* Conclusão do módulo */}

            <Card className="shadow-sm border-success my-4">

                <Card.Body className="text-center py-4">

                    <FaCheckCircle
                        size={55}
                        color="#247650"
                        className="mb-3"
                    />

                    <h3 className="text-success">

                        Chegaste ao final do módulo POO!

                    </h3>

                    <p>

                        Ao longo deste módulo exploraste
                        classes e objetos, atributos e métodos,
                        encapsulamento, herança e polimorfismo.

                    </p>

                    <p className="mb-0">

                        Continua a praticar e aplica estes
                        conhecimentos no desenvolvimento
                        dos teus projetos.

                    </p>

                </Card.Body>

            </Card>


            {/* Navegação */}

            <div className="d-flex flex-wrap gap-3">

                <Button
                    as={Link}
                    to="/poo"
                    variant="outline-success"
                >

                    <FaArrowLeft className="me-2" />

                    Voltar à POO

                </Button>

                <Button
                    as={Link}
                    to="/bases-dados"
                    variant="success"
                >

                    <FaDatabase className="me-2" />

                    Explorar Bases de Dados

                </Button>

            </div>

        </Container>

    );
}

export default AplicacaoPraticaPOO;