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
    FaLock,
    FaUnlock,
    FaShieldAlt,
    FaArrowLeft,
    FaLaptopCode
} from "react-icons/fa";

import { Link } from "react-router-dom";

import SimuladorEncapsulamento from "../../components/SimuladorEncapsulamento";

import Questionario from "../../components/Questionario";

import questionarioEncapsulamento from "../../data/questionarioEncapsulamento";

function Encapsulamento() {

    return (

        <Container className="py-4">

            {/* Cabeçalho */}

            <div className="text-center mb-4">

                <FaLock size={60} color="#247650" />

                <h1 className="titulo-principal mt-3">
                    Encapsulamento
                </h1>

                <p className="lead">
                    Proteger os dados e controlar o acesso
                    ao estado dos objetos
                </p>

            </div>

            {/* 1. Aprender */}

            <Card className="shadow-sm mb-4">

                <Card.Body>

                    <h3 className="titulo-principal">
                        1. Aprender
                    </h3>

                    <p>
                        O encapsulamento é um dos pilares
                        fundamentais da Programação Orientada
                        a Objetos.
                    </p>

                    <p>
                        Consiste em reunir dados e comportamentos
                        numa classe, protegendo os detalhes internos
                        e controlando o acesso ao estado dos objetos.
                    </p>

                    <Row className="g-3 my-3">

                        <Col md={6}>

                            <Card className="h-100 border-danger">

                                <Card.Body>

                                    <FaUnlock
                                        size={35}
                                        className="text-danger mb-3"
                                    />

                                    <h5 className="text-danger">
                                        Sem encapsulamento
                                    </h5>

                                    <ul>
                                        <li>Atributos públicos.</li>
                                        <li>Acesso direto aos dados.</li>
                                        <li>Possibilidade de contornar validações.</li>
                                        <li>Risco de estados inconsistentes.</li>
                                    </ul>

                                    <pre className="bg-dark text-light p-3 rounded mb-0">

                                        <code>{`conta.saldo = -5000`}</code>

                                    </pre>

                                </Card.Body>

                            </Card>

                        </Col>

                        <Col md={6}>

                            <Card className="h-100 border-success">

                                <Card.Body>

                                    <FaLock
                                        size={35}
                                        color="#247650"
                                        className="mb-3"
                                    />

                                    <h5 className="text-success">
                                        Com encapsulamento
                                    </h5>

                                    <ul>
                                        <li>Atributos privados.</li>
                                        <li>Acesso controlado por métodos.</li>
                                        <li>Validação das operações.</li>
                                        <li>Proteção do estado interno.</li>
                                    </ul>

                                    <pre className="bg-dark text-light p-3 rounded mb-0">

                                        <code>{`conta.levantar(5000)`}</code>

                                    </pre>

                                </Card.Body>

                            </Card>

                        </Col>

                    </Row>

                    <h5 className="mt-4">
                        Visibilidade dos atributos e métodos
                    </h5>

                    <Table bordered responsive hover>

                        <thead className="table-success">

                            <tr>
                                <th>Visibilidade</th>
                                <th>UML</th>
                                <th>Python</th>
                                <th>JavaScript</th>
                            </tr>

                        </thead>

                        <tbody>

                            <tr>
                                <td>Pública</td>
                                <td>+</td>
                                <td>self.saldo</td>
                                <td>this.saldo</td>
                            </tr>

                            <tr>
                                <td>Privada</td>
                                <td>−</td>
                                <td>self.__saldo</td>
                                <td>this.#saldo</td>
                            </tr>

                        </tbody>

                    </Table>

                    <Alert variant="info">

                        Em Python, o prefixo __ utiliza o mecanismo
                        de name mangling, dificultando o acesso direto.

                        Em JavaScript, os campos privados declarados
                        com # são protegidos pela própria linguagem.

                    </Alert>

                    <h5>Vantagens do encapsulamento</h5>

                    <ul>
                        <li>Proteção do estado interno dos objetos.</li>
                        <li>Validação centralizada dos dados.</li>
                        <li>Redução de estados inconsistentes.</li>
                        <li>Maior facilidade de manutenção.</li>
                        <li>Separação entre interface e implementação.</li>
                    </ul>

                    <Alert variant="success" className="mb-0">

                        <FaShieldAlt className="me-2" />

                        O encapsulamento permite controlar
                        como os dados são consultados e modificados.

                    </Alert>

                </Card.Body>

            </Card>

            {/* 2. Compreender */}

            <Card className="shadow-sm mb-4">

                <Card.Body>

                    <h3 className="titulo-principal">
                        2. Compreender
                    </h3>

                    <p>
                        Observa uma implementação simplificada
                        de uma conta encapsulada em Python.
                    </p>

                    <pre className="bg-dark text-light p-3 rounded">

                        <code>{`import math

class ContaEncapsulada:

    def __init__(self, titular, saldo=0):

        if not math.isfinite(saldo) or saldo < 0:
            raise ValueError("Saldo inicial inválido.")

        self.__titular = titular
        self.__saldo = saldo

    def consultarTitular(self):
        return self.__titular

    def consultarSaldo(self):
        return self.__saldo

    def __validarValor(self, valor):
        return math.isfinite(valor) and valor > 0

    def depositar(self, valor):

        if not self.__validarValor(valor):
            return False

        self.__saldo += valor
        return True

    def levantar(self, valor):

        if not self.__validarValor(valor):
            return False

        if valor > self.__saldo:
            return False

        self.__saldo -= valor
        return True


# Criar uma instância

conta = ContaEncapsulada("Ana Silva", 1000)

# Operações autorizadas

conta.depositar(250)
conta.levantar(100)

print(conta.consultarSaldo())

# Operação inválida

if not conta.levantar(5000):
    print("Operação rejeitada.")

print(conta.consultarSaldo())`}</code>

                    </pre>

                    <h5>Resultado da execução</h5>

                    <pre className="bg-light border p-3 rounded">

                        <code>{`1150
Operação rejeitada.
1150`}</code>

                    </pre>

                    <h5 className="mt-4">
                        Interface pública da classe
                    </h5>

                    <Table bordered responsive hover>

                        <thead className="table-success">

                            <tr>
                                <th>Método</th>
                                <th>Finalidade</th>
                            </tr>

                        </thead>

                        <tbody>

                            <tr>
                                <td>consultarTitular()</td>
                                <td>Consultar o titular da conta.</td>
                            </tr>

                            <tr>
                                <td>consultarSaldo()</td>
                                <td>Consultar o saldo disponível.</td>
                            </tr>

                            <tr>
                                <td>depositar(valor)</td>
                                <td>Aumentar o saldo após validação.</td>
                            </tr>

                            <tr>
                                <td>levantar(valor)</td>
                                <td>Diminuir o saldo após validação.</td>
                            </tr>

                        </tbody>

                    </Table>

                    <Alert variant="warning" className="mb-0">

                        O método __validarValor() é interno à classe.
                        Não faz parte da sua interface pública.

                    </Alert>

                </Card.Body>

            </Card>

            {/* 3. Experimentar */}

            <Card className="shadow-sm mb-4">

                <Card.Body>

                    <h3 className="titulo-principal">
                        3. Experimentar
                    </h3>

                    <p>
                        Compara duas contas bancárias:
                        uma com atributos públicos e outra
                        com atributos privados.
                    </p>

                    <Alert variant="light" className="border">

                        <h5 className="text-success">
                            Desafio prático
                        </h5>

                        <ol className="mb-0">

                            <li>
                                Observa o saldo inicial das duas contas.
                            </li>

                            <li>
                                Altera diretamente o saldo público
                                para -5000 €.
                            </li>

                            <li>
                                Tenta efetuar a mesma alteração
                                na conta encapsulada.
                            </li>

                            <li>
                                Deposita 250 € na conta encapsulada.
                            </li>

                            <li>
                                Levanta 100 €.
                            </li>

                            <li>
                                Tenta levantar 5000 €.
                            </li>

                            <li>
                                Experimenta depositar um valor negativo.
                            </li>

                            <li>
                                Compara os resultados e reinicia
                                o simulador.
                            </li>

                        </ol>

                    </Alert>

                    <SimuladorEncapsulamento />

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
                        O encapsulamento pode ser aplicado
                        em diferentes projetos de software.
                    </p>

                    <Table bordered responsive hover>

                        <thead className="table-success">

                            <tr>
                                <th>Projeto</th>
                                <th>Dados a proteger</th>
                                <th>Operações controladas</th>
                            </tr>

                        </thead>

                        <tbody>

                            <tr>
                                <td>Loja online</td>
                                <td>Preço e stock</td>
                                <td>atualizarPreco(), vender()</td>
                            </tr>

                            <tr>
                                <td>Gestão de biblioteca</td>
                                <td>Disponibilidade do livro</td>
                                <td>emprestar(), devolver()</td>
                            </tr>

                            <tr>
                                <td>Gestão escolar</td>
                                <td>Classificação</td>
                                <td>atribuirNota()</td>
                            </tr>

                            <tr>
                                <td>Jogo</td>
                                <td>Vida e energia</td>
                                <td>receberDano(), recuperarVida()</td>
                            </tr>

                            <tr>
                                <td>Gestão de reservas</td>
                                <td>Estado da reserva</td>
                                <td>reservar(), cancelar()</td>
                            </tr>

                        </tbody>

                    </Table>

                    <Alert variant="success" className="mb-0">

                        <strong>Para refletir:</strong>{" "}

                        Que atributos do teu projeto PAP
                        deveriam ser protegidos contra
                        alterações diretas?

                    </Alert>

                </Card.Body>

            </Card>

            {/* 4. Avaliar conhecimentos */}

            <Questionario
                titulo="4. Avaliar conhecimentos"
                perguntas={questionarioEncapsulamento}
                tema="Encapsulamento"
            />

            {/* Navegação */}

            <Button
                as={Link}
                to="/poo"
                variant="outline-success"
                className="mt-3"
            >

                <FaArrowLeft className="me-2" />

                Voltar à POO

            </Button>

        </Container>

    );
}

export default Encapsulamento;