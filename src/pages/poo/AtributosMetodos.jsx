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
    FaCog,
    FaDatabase,
    FaCode,
    FaArrowLeft
} from "react-icons/fa";

import { Link } from "react-router-dom";

import SimuladorContaBancaria from "../../components/SimuladorContaBancaria";

import Questionario from "../../components/Questionario";

import questionarioAtributosMetodos from "../../data/questionarioAtributosMetodos";

function AtributosMetodos() {

    return (

        <Container className="py-4">

            {/* Cabeçalho */}

            <div className="text-center mb-4">

                <FaCog size={60} color="#247650" />

                <h1 className="titulo-principal mt-3">
                    Atributos e métodos
                </h1>

                <p className="lead">
                    Compreender o estado e o comportamento dos objetos
                </p>

            </div>

            {/* 1. Aprender */}

            <Card className="shadow-sm mb-4">

                <Card.Body>

                    <h3 className="titulo-principal">
                        1. Aprender
                    </h3>

                    <p>
                        Na Programação Orientada a Objetos,
                        os atributos representam o estado de um
                        objeto e os métodos definem o seu
                        comportamento.
                    </p>

                    <Row className="g-3 my-3">

                        <Col md={6}>

                            <Card
                                className="h-100"
                                style={{
                                    backgroundColor: "#e4f1ea",
                                    borderColor: "#247650"
                                }}
                            >

                                <Card.Body>

                                    <FaDatabase
                                        size={30}
                                        color="#247650"
                                        className="mb-3"
                                    />

                                    <h5 className="text-success">
                                        Atributos — Estado
                                    </h5>

                                    <p>
                                        São os dados que caracterizam
                                        um objeto num determinado
                                        momento.
                                    </p>

                                    <p>
                                        Exemplos de atributos de
                                        uma conta bancária:
                                    </p>

                                    <ul>
                                        <li>titular</li>
                                        <li>saldo</li>
                                    </ul>

                                </Card.Body>

                            </Card>

                        </Col>

                        <Col md={6}>

                            <Card
                                className="h-100"
                                style={{
                                    backgroundColor: "#e4f1ea",
                                    borderColor: "#247650"
                                }}
                            >

                                <Card.Body>

                                    <FaCode
                                        size={30}
                                        color="#247650"
                                        className="mb-3"
                                    />

                                    <h5 className="text-success">
                                        Métodos — Comportamento
                                    </h5>

                                    <p>
                                        São operações que permitem
                                        consultar ou modificar o
                                        estado de um objeto.
                                    </p>

                                    <p>
                                        Exemplos de métodos de
                                        uma conta bancária:
                                    </p>

                                    <ul>
                                        <li>depositar(valor)</li>
                                        <li>levantar(valor)</li>
                                        <li>consultarSaldo()</li>
                                    </ul>

                                </Card.Body>

                            </Card>

                        </Col>

                    </Row>

                    <h5>Conceitos fundamentais</h5>

                    <Table bordered responsive hover>

                        <thead className="table-success">

                            <tr>
                                <th>Conceito</th>
                                <th>Descrição</th>
                                <th>Exemplo</th>
                            </tr>

                        </thead>

                        <tbody>

                            <tr>
                                <td>Atributo</td>
                                <td>Dado associado ao objeto</td>
                                <td>saldo</td>
                            </tr>

                            <tr>
                                <td>Método</td>
                                <td>Operação do objeto</td>
                                <td>depositar()</td>
                            </tr>

                            <tr>
                                <td>Parâmetro</td>
                                <td>Dado recebido pelo método</td>
                                <td>valor</td>
                            </tr>

                            <tr>
                                <td>Valor de retorno</td>
                                <td>Resultado devolvido pelo método</td>
                                <td>return self.saldo</td>
                            </tr>

                            <tr>
                                <td>Estado</td>
                                <td>Valores atuais dos atributos</td>
                                <td>saldo = 1000</td>
                            </tr>

                            <tr>
                                <td>Comportamento</td>
                                <td>Operações que o objeto executa</td>
                                <td>Levantar dinheiro</td>
                            </tr>

                        </tbody>

                    </Table>

                    <Alert variant="success">

                        Os atributos representam aquilo que
                        um objeto possui ou conhece.

                        Os métodos representam aquilo que
                        um objeto pode fazer.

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
                        da classe ContaBancaria em Python.
                    </p>

                    <pre className="bg-dark text-light p-3 rounded">

                        <code>{`import math

class ContaBancaria:

    def __init__(self, titular, saldo=0):
        self.titular = titular
        self.saldo = saldo

    def validarValor(self, valor):
        return (
            math.isfinite(valor)
            and valor > 0
            and abs(valor * 100 - round(valor * 100)) < 0.000001
        )

    def depositar(self, valor):
        if not self.validarValor(valor):
            return False

        self.saldo = round(self.saldo + valor, 2)
        return True

    def levantar(self, valor):
        if not self.validarValor(valor):
            return False

        if valor > self.saldo:
            return False

        self.saldo = round(self.saldo - valor, 2)
        return True

    def consultarSaldo(self):
        return self.saldo


# Criar uma instância

conta1 = ContaBancaria("Ana Silva", 1000)

# Executar operações

conta1.depositar(250)
conta1.levantar(100)

print(conta1.consultarSaldo())

# Tentar um levantamento inválido

if not conta1.levantar(2000):
    print("Operação rejeitada: saldo insuficiente.")

print(conta1.consultarSaldo())`}</code>

                    </pre>

                    <h5>Resultado da execução</h5>

                    <pre className="bg-light border p-3 rounded">

                        <code>{`1150
Operação rejeitada: saldo insuficiente.
1150`}</code>

                    </pre>

                    <h5 className="mt-4">
                        Evolução do estado do objeto
                    </h5>

                    <Table bordered responsive hover>

                        <thead className="table-success">

                            <tr>
                                <th>Operação</th>
                                <th>Saldo</th>
                                <th>Resultado</th>
                            </tr>

                        </thead>

                        <tbody>

                            <tr>
                                <td>Criação da conta</td>
                                <td>1000 €</td>
                                <td>Estado inicial</td>
                            </tr>

                            <tr>
                                <td>depositar(250)</td>
                                <td>1250 €</td>
                                <td className="text-success">
                                    Sucesso
                                </td>
                            </tr>

                            <tr>
                                <td>levantar(100)</td>
                                <td>1150 €</td>
                                <td className="text-success">
                                    Sucesso
                                </td>
                            </tr>

                            <tr>
                                <td>levantar(2000)</td>
                                <td>1150 €</td>
                                <td className="text-danger">
                                    Operação rejeitada
                                </td>
                            </tr>

                        </tbody>

                    </Table>

                    <Alert variant="info">

                        Uma operação inválida não deve alterar
                        o estado do objeto.

                        A validação dos dados é fundamental
                        para garantir a consistência da aplicação.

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
                        Utiliza o simulador para compreender
                        como os métodos podem consultar e
                        modificar os atributos de um objeto.
                    </p>

                    <Alert variant="light" className="border">

                        <h5 className="text-success">
                            Desafio prático
                        </h5>

                        <ol className="mb-0">

                            <li>
                                Observa o saldo inicial da conta.
                            </li>

                            <li>
                                Efetua um depósito de 250 €.
                            </li>

                            <li>
                                Efetua um levantamento de 100 €.
                            </li>

                            <li>
                                Tenta levantar 2000 €.
                            </li>

                            <li>
                                Experimenta depositar um valor negativo.
                            </li>

                            <li>
                                Consulta o saldo e analisa o histórico.
                            </li>

                            <li>
                                Reinicia o simulador.
                            </li>

                        </ol>

                    </Alert>

                    <SimuladorContaBancaria />

                    <Alert variant="info">

                        Este simulador utiliza uma classe
                        JavaScript real para representar
                        a conta bancária.

                        Os conceitos apresentados em Python
                        são aplicados também na implementação
                        em React.

                    </Alert>

                    <Alert variant="warning">

                        <h5>Para refletir...</h5>

                        <p>
                            O que aconteceria se fosse possível
                            alterar diretamente o saldo da conta,
                            sem utilizar os métodos?
                        </p>

                        <pre className="bg-dark text-light p-3 rounded">

                            <code>
                                conta1.saldo = -5000
                            </code>

                        </pre>

                        <p className="mb-0">

                            Esta alteração poderia colocar o
                            objeto num estado inválido.

                            No próximo tema iremos estudar
                            o encapsulamento e compreender
                            como proteger os atributos.

                        </p>

                    </Alert>

                </Card.Body>

            </Card>

            {/* 4. Avaliar */}

            <Questionario
                titulo="4. Avaliar conhecimentos"
                perguntas={questionarioAtributosMetodos}
                tema="Atributos e métodos"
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

export default AtributosMetodos;