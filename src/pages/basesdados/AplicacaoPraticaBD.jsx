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
    FaShoppingCart,
    FaDatabase,
    FaShieldAlt,
    FaLaptopCode,
    FaArrowLeft
} from "react-icons/fa";

import { Link } from "react-router-dom";

import SimuladorCodeLabShop
    from "../../components/SimuladorCodeLabShop";

import Questionario
    from "../../components/Questionario";

import questionarioAplicacaoPraticaBD
    from "../../data/questionarioAplicacaoPraticaBD";


function AplicacaoPraticaBD() {

    return (
        <Container className="py-4">

            {/* Cabeçalho */}

            <div className="text-center mb-4">

                <FaShoppingCart
                    size={60}
                    color="#247650"
                />

                <h1 className="titulo-principal mt-3">
                    Aplicação prática de Bases de Dados
                </h1>

                <p className="lead">
                    CodeLab Shop — Da modelação à implementação
                </p>

            </div>


            {/* 1. Aprender */}

            <Card className="shadow-sm mb-4">

                <Card.Body>

                    <h2 className="text-success mb-4">
                        1. Aprender
                    </h2>

                    <h4>Da teoria à prática</h4>

                    <p>
                        O CodeLab Shop é uma aplicação educativa
                        de gestão comercial que integra os conceitos
                        estudados ao longo do módulo de Bases de Dados.
                    </p>

                    <p>
                        Permite compreender como uma aplicação
                        informática utiliza uma base de dados para
                        armazenar, consultar e atualizar informação.
                    </p>

                    <Row className="g-3 mb-4">

                        <Col md={6}>

                            <Card className="h-100 bg-light">

                                <Card.Body>

                                    <h5 className="text-success">
                                        <FaDatabase /> Gestão de dados
                                    </h5>

                                    <ul className="mb-0">
                                        <li>Gestão de clientes</li>
                                        <li>Catálogo de produtos</li>
                                        <li>Registo de encomendas</li>
                                        <li>Controlo de stock</li>
                                        <li>Indicadores de gestão</li>
                                    </ul>

                                </Card.Body>

                            </Card>

                        </Col>

                        <Col md={6}>

                            <Card className="h-100 bg-light">

                                <Card.Body>

                                    <h5 className="text-success">
                                        <FaShieldAlt /> Integridade dos dados
                                    </h5>

                                    <ul className="mb-0">
                                        <li>Chaves primárias</li>
                                        <li>Chaves estrangeiras</li>
                                        <li>Restrições de integridade</li>
                                        <li>Validação das operações</li>
                                        <li>Transações SQL</li>
                                    </ul>

                                </Card.Body>

                            </Card>

                        </Col>

                    </Row>

                    <h4>Estrutura da base de dados</h4>

                    <Table striped bordered responsive>

                        <thead className="table-success">
                            <tr>
                                <th>Tabela</th>
                                <th>Finalidade</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td>Clientes</td>
                                <td>Armazenar os dados dos clientes.</td>
                            </tr>
                            <tr>
                                <td>Produtos</td>
                                <td>Gerir produtos, preços e stock.</td>
                            </tr>
                            <tr>
                                <td>Encomendas</td>
                                <td>Registar as encomendas dos clientes.</td>
                            </tr>
                            <tr>
                                <td>DetalhesEncomenda</td>
                                <td>Relacionar encomendas e produtos.</td>
                            </tr>
                        </tbody>

                    </Table>

                    <h4 className="mt-4">
                        Transações e propriedades ACID
                    </h4>

                    <p>
                        Uma transação permite executar várias
                        operações SQL como uma única unidade lógica.
                    </p>

                    <Table striped bordered responsive>

                        <thead className="table-success">
                            <tr>
                                <th>Propriedade</th>
                                <th>Descrição</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td>Atomicidade</td>
                                <td>
                                    Todas as operações são concluídas
                                    ou todas são anuladas.
                                </td>
                            </tr>
                            <tr>
                                <td>Consistência</td>
                                <td>
                                    A base de dados mantém as regras
                                    de integridade definidas.
                                </td>
                            </tr>
                            <tr>
                                <td>Isolamento</td>
                                <td>
                                    As transações concorrentes são
                                    isoladas de acordo com as garantias
                                    do SGBD.
                                </td>
                            </tr>
                            <tr>
                                <td>Durabilidade</td>
                                <td>
                                    As alterações confirmadas são
                                    preservadas num sistema com
                                    armazenamento persistente.
                                </td>
                            </tr>
                        </tbody>

                    </Table>

                    <Alert variant="warning" className="mb-0">
                        <strong>Atenção:</strong> o CodeLab Shop
                        utiliza uma base de dados em memória.
                        Permite estudar transações reais, mas não
                        garante a persistência dos dados após
                        fechar ou reiniciar a aplicação.
                    </Alert>

                </Card.Body>

            </Card>


            {/* 2. Compreender */}

            <Card className="shadow-sm mb-4">

                <Card.Body>

                    <h2 className="text-success mb-4">
                        2. Compreender
                    </h2>

                    <h4>Relacionamentos entre tabelas</h4>

                    <Row className="g-2 text-center align-items-center mb-4">

                        {[
                            "Clientes",
                            "Encomendas",
                            "DetalhesEncomenda",
                            "Produtos"
                        ].map((tabela) => (

                            <Col xs={12} md={3} key={tabela}>

                                <Card className="bg-light h-100">

                                    <Card.Body>

                                        <FaDatabase
                                            size={28}
                                            color="#247650"
                                        />

                                        <div className="fw-bold mt-2">
                                            {tabela}
                                        </div>

                                    </Card.Body>

                                </Card>

                            </Col>

                        ))}

                    </Row>

                    <Table bordered responsive>

                        <thead className="table-success">
                            <tr>
                                <th>Relacionamento</th>
                                <th>Cardinalidade</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td>Clientes — Encomendas</td>
                                <td>1:N</td>
                            </tr>
                            <tr>
                                <td>Encomendas — DetalhesEncomenda</td>
                                <td>1:N</td>
                            </tr>
                            <tr>
                                <td>Produtos — DetalhesEncomenda</td>
                                <td>1:N</td>
                            </tr>
                            <tr>
                                <td>Encomendas — Produtos</td>
                                <td>N:M (através da tabela associativa)</td>
                            </tr>
                        </tbody>

                    </Table>

                    <h4 className="mt-4">
                        Registo de uma encomenda
                    </h4>

                    <p>
                        Uma encomenda implica várias operações
                        relacionadas entre si:
                    </p>

                    <ol>
                        <li>Validar o cliente e o produto.</li>
                        <li>Validar a quantidade e o stock.</li>
                        <li>Iniciar uma transação.</li>
                        <li>Inserir a encomenda.</li>
                        <li>Inserir os respetivos detalhes.</li>
                        <li>Atualizar o stock.</li>
                        <li>Confirmar ou anular a transação.</li>
                    </ol>

                    <h5 className="mt-4">
                        Exemplo de uma transação SQL
                    </h5>

                    <pre className="bg-dark text-light p-3 rounded">
                        <code>{`BEGIN TRANSACTION;

-- Inserir a encomenda
INSERT INTO Encomendas (id, cliente_id)
VALUES (100, 1);

-- Inserir os detalhes
INSERT INTO DetalhesEncomenda
    (encomenda_id, produto_id, quantidade)
VALUES (100, 1, 2);

-- Atualizar o stock
UPDATE Produtos
SET stock = stock - 2
WHERE id = 1;

-- Confirmar as operações
COMMIT;`}</code>
                    </pre>

                    <Alert variant="info">
                        Este exemplo é simplificado para fins
                        pedagógicos. Numa aplicação real, devem
                        ser validados os dados, o stock e os
                        campos obrigatórios do esquema utilizado.
                    </Alert>

                    <h5>Quando ocorre um erro</h5>

                    <pre className="bg-dark text-light p-3 rounded">
                        <code>{`ROLLBACK;

-- Anula as alterações ainda não confirmadas
-- da transação atual.`}</code>
                    </pre>

                    <Alert variant="success" className="mb-0">
                        <strong>Objetivo:</strong> impedir que uma
                        encomenda fique parcialmente registada
                        ou que o stock fique inconsistente.
                    </Alert>

                </Card.Body>

            </Card>


            {/* 3. Experimentar */}

            <Card className="shadow-sm mb-4">

                <Card.Body>

                    <h2 className="text-success mb-3">
                        3. Experimentar
                    </h2>

                    <p>
                        Explora o laboratório CodeLab Shop e
                        observa o comportamento da base de dados
                        durante as operações de gestão comercial.
                    </p>

                    <Alert variant="info">

                        <strong>Desafios propostos:</strong>

                        <ol className="mt-2 mb-0">
                            <li>Regista três encomendas diferentes.</li>
                            <li>Observa a atualização dos indicadores.</li>
                            <li>Tenta encomendar uma quantidade inválida.</li>
                            <li>Tenta ultrapassar o stock disponível.</li>
                            <li>Analisa as instruções SQL apresentadas.</li>
                            <li>Reinicia a base de dados.</li>
                        </ol>

                    </Alert>

                    <SimuladorCodeLabShop />

                </Card.Body>

            </Card>


            {/* Aplicação à PAP */}

            <Card className="shadow-sm mb-4">

                <Card.Body>

                    <h2 className="text-success mb-4">
                        <FaLaptopCode /> Aplicação à PAP
                    </h2>

                    <p>
                        Os conceitos utilizados no CodeLab Shop
                        podem ser aplicados a diferentes projetos
                        de Prova de Aptidão Profissional.
                    </p>

                    <Table striped bordered responsive>

                        <thead className="table-success">
                            <tr>
                                <th>Projeto PAP</th>
                                <th>Possíveis tabelas</th>
                                <th>Operação crítica</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td>Loja online</td>
                                <td>Clientes, Produtos, Encomendas</td>
                                <td>Registar uma venda e atualizar o stock</td>
                            </tr>
                            <tr>
                                <td>Biblioteca</td>
                                <td>Livros, Leitores, Empréstimos</td>
                                <td>Registar um empréstimo</td>
                            </tr>
                            <tr>
                                <td>Gestão escolar</td>
                                <td>Alunos, Disciplinas, Classificações</td>
                                <td>Registar classificações</td>
                            </tr>
                            <tr>
                                <td>Gestão de reservas</td>
                                <td>Clientes, Serviços, Reservas</td>
                                <td>Impedir reservas incompatíveis</td>
                            </tr>
                            <tr>
                                <td>Jogo</td>
                                <td>Jogadores, Inventário, Pontuações</td>
                                <td>Atualizar inventário e pontuação</td>
                            </tr>
                            <tr>
                                <td>Gestão de oficina</td>
                                <td>Clientes, Veículos, Reparações</td>
                                <td>Registar reparações e peças utilizadas</td>
                            </tr>
                        </tbody>

                    </Table>

                    <Alert variant="success" className="mt-4">

                        <h5>Reflete sobre o teu projeto PAP</h5>

                        <ol className="mb-0">
                            <li>Que tabelas necessita a tua aplicação?</li>
                            <li>Como se relacionam essas tabelas?</li>
                            <li>Que restrições de integridade são necessárias?</li>
                            <li>Que operações devem utilizar transações?</li>
                            <li>O que deverá acontecer quando ocorre um erro?</li>
                            <li>Como garantir a persistência dos dados?</li>
                            <li>Que indicadores poderão ser úteis ao utilizador?</li>
                        </ol>

                    </Alert>

                    <p className="mb-0">
                        <strong>Próximo passo:</strong> estabelecer
                        uma ligação entre a aplicação e um SGBD,
                        através de uma tecnologia de acesso a dados.
                    </p>

                </Card.Body>

            </Card>


            {/* 4. Avaliar conhecimentos */}

            <Questionario
                titulo="4. Avaliar conhecimentos"
                perguntas={questionarioAplicacaoPraticaBD}
                tema="Aplicação prática de Bases de Dados"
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

export default AplicacaoPraticaBD;