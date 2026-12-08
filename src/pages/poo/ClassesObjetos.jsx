import { useState } from "react";

import {
    Container,
    Card,
    Row,
    Col,
    Form,
    Button,
    Alert
} from "react-bootstrap";

import {
    FaCubes,
    FaUserGraduate,
    FaPlus,
    FaTrashAlt,
    FaRedo
} from "react-icons/fa";

import { Link } from "react-router-dom";

import Aluno from "../../utils/aluno";
import DiagramaClasse from "../../components/DiagramaClasse";
import Questionario from "../../components/Questionario";
import questionarioClassesObjetos from "../../data/questionarioClassesObjetos";

function criarObjetosIniciais() {
    return [
        { id: 1, objeto: new Aluno("Ana", 17) },
        { id: 2, objeto: new Aluno("Miguel", 18) }
    ];
}

function ClassesObjetos() {

    const [nome, setNome] = useState("");
    const [idade, setIdade] = useState("17");

    const [alunos, setAlunos] = useState(criarObjetosIniciais);

    const [proximoId, setProximoId] = useState(3);

    const [mensagem, setMensagem] = useState("");
    const [erro, setErro] = useState("");

    // Criar uma nova instância da classe Aluno

    function criarAluno(evento) {

        evento.preventDefault();

        const idadeNumerica = Number(idade);

        if (
            nome.trim() === "" ||
            idade.trim() === "" ||
            !Number.isInteger(idadeNumerica) ||
            idadeNumerica < 1 ||
            idadeNumerica > 120
        ) {
            setErro("Introduz um nome e uma idade válida.");
            setMensagem("");
            return;
        }

        const novoAluno = new Aluno(
            nome.trim(),
            idadeNumerica
        );

        setAlunos(lista => [
            ...lista,
            {
                id: proximoId,
                objeto: novoAluno
            }
        ]);

        setMensagem(
            `Objeto aluno${proximoId} criado com sucesso!`
        );

        setProximoId(id => id + 1);
        setNome("");
        setErro("");
    }

    // Executar o método apresentar()

    function apresentarAluno(aluno) {

        setMensagem(aluno.objeto.apresentar());
        setErro("");
    }

    // Remover um objeto

    function removerAluno(id) {

        setAlunos(lista =>
            lista.filter(aluno => aluno.id !== id)
        );

        setMensagem(`Objeto aluno${id} removido.`);
        setErro("");
    }

    // Reiniciar o simulador

    function reiniciar() {

        setAlunos(criarObjetosIniciais());
        setProximoId(3);
        setNome("");
        setIdade("17");
        setMensagem("");
        setErro("");
    }

    return (
        <Container className="py-4">

            {/* Cabeçalho */}

            <div className="text-center mb-4">

                <FaCubes size={60} color="#247650" />

                <h1 className="titulo-principal mt-3">
                    Classes e objetos
                </h1>

                <p className="lead">
                    Da definição de uma classe à criação de objetos
                </p>

            </div>

            {/* 1. Aprender */}

            <Card className="shadow-sm mb-4">

                <Card.Body>

                    <h3 className="titulo-principal">
                        1. Aprender
                    </h3>

                    <p>
                        A Programação Orientada a Objetos (POO)
                        é um paradigma de programação que organiza
                        o software em classes e objetos.
                    </p>

                    <h5>O que é uma classe?</h5>

                    <p>
                        Uma classe é um modelo que define os
                        atributos e os métodos dos objetos.
                    </p>

                    <h5>O que é um objeto?</h5>

                    <p>
                        Um objeto é uma instância de uma classe.
                        Cada objeto pode possuir os seus próprios
                        valores para os atributos.
                    </p>

                    <h5>Conceitos fundamentais</h5>

                    <ul>
                        <li>
                            <strong>Classe:</strong> modelo para
                            a criação de objetos.
                        </li>

                        <li>
                            <strong>Objeto:</strong> instância
                            de uma classe.
                        </li>

                        <li>
                            <strong>Atributos:</strong> dados
                            que caracterizam um objeto.
                        </li>

                        <li>
                            <strong>Métodos:</strong> operações
                            ou comportamentos dos objetos.
                        </li>

                        <li>
                            <strong>Instanciação:</strong> processo
                            de criação de um objeto.
                        </li>
                    </ul>

                    <DiagramaClasse />

                    <Alert variant="success">

                        Uma classe pode ser comparada à planta
                        de uma casa. A partir da mesma planta,
                        podem ser construídas várias casas,
                        cada uma com características próprias.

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
                        Observa a definição da classe Aluno
                        e a criação de dois objetos em Python.
                    </p>

                    <pre className="bg-dark text-light p-3 rounded">
                        <code>{`class Aluno:

    def __init__(self, nome, idade):
        self.nome = nome
        self.idade = idade

    def apresentar(self):
        return f"Olá! Chamo-me {self.nome} e tenho {self.idade} anos."


aluno1 = Aluno("Ana", 17)
aluno2 = Aluno("Miguel", 18)

print(aluno1.apresentar())
print(aluno2.apresentar())`}</code>
                    </pre>

                    <h5>Resultado da execução</h5>

                    <pre className="bg-light border p-3 rounded">
                        <code>{`Olá! Chamo-me Ana e tenho 17 anos.
Olá! Chamo-me Miguel e tenho 18 anos.`}</code>
                    </pre>

                    <Alert variant="info">

                        Os objetos aluno1 e aluno2 pertencem
                        à mesma classe, mas possuem valores
                        diferentes nos seus atributos.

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
                        Cria objetos da classe Aluno, observa
                        os seus atributos e experimenta executar
                        o método apresentar().
                    </p>

                    <Form onSubmit={criarAluno}>

                        <Row className="g-3 align-items-end">

                            <Col md={6}>

                                <Form.Group controlId="nomeAluno">

                                    <Form.Label>
                                        Nome do aluno
                                    </Form.Label>

                                    <Form.Control
                                        type="text"
                                        value={nome}
                                        maxLength={60}
                                        placeholder="Introduz um nome"
                                        onChange={e =>
                                            setNome(e.target.value)
                                        }
                                        required
                                    />

                                </Form.Group>

                            </Col>

                            <Col md={3}>

                                <Form.Group controlId="idadeAluno">

                                    <Form.Label>
                                        Idade
                                    </Form.Label>

                                    <Form.Control
                                        type="number"
                                        min={1}
                                        max={120}
                                        step={1}
                                        value={idade}
                                        onChange={e =>
                                            setIdade(e.target.value)
                                        }
                                        required
                                    />

                                </Form.Group>

                            </Col>

                            <Col md={3}>

                                <Button
                                    type="submit"
                                    variant="success"
                                    className="w-100"
                                >
                                    <FaPlus className="me-2" />
                                    Criar objeto
                                </Button>

                            </Col>

                        </Row>

                    </Form>

                    {erro && (
                        <Alert variant="danger" className="mt-3">
                            {erro}
                        </Alert>
                    )}

                    {mensagem && (
                        <Alert variant="success" className="mt-3">
                            {mensagem}
                        </Alert>
                    )}

                    <hr className="my-4" />

                    <h5 className="text-center mb-4">
                        Objetos da classe Aluno
                    </h5>

                    <Row className="g-3">

                        {alunos.map(aluno => (

                            <Col
                                key={aluno.id}
                                xs={12}
                                md={6}
                                lg={4}
                            >

                                <Card
                                    className="h-100 shadow-sm"
                                    style={{
                                        borderColor: "#247650"
                                    }}
                                >

                                    <Card.Header
                                        className="text-center"
                                        style={{
                                            backgroundColor: "#247650",
                                            color: "white"
                                        }}
                                    >

                                        <FaUserGraduate size={28} />

                                        <h5 className="mt-2 mb-1">
                                            aluno{aluno.id}
                                        </h5>

                                        <small>
                                            Instância da classe Aluno
                                        </small>

                                    </Card.Header>

                                    <Card.Body>

                                        <p>
                                            <strong>Nome:</strong>{" "}
                                            {aluno.objeto.nome}
                                        </p>

                                        <p>
                                            <strong>Idade:</strong>{" "}
                                            {aluno.objeto.idade}
                                        </p>

                                        <Button
                                            variant="outline-success"
                                            className="w-100"
                                            onClick={() =>
                                                apresentarAluno(aluno)
                                            }
                                        >
                                            apresentar()
                                        </Button>

                                        <Button
                                            variant="outline-danger"
                                            className="w-100 mt-2"
                                            onClick={() =>
                                                removerAluno(aluno.id)
                                            }
                                        >
                                            <FaTrashAlt className="me-2" />
                                            Remover
                                        </Button>

                                    </Card.Body>

                                </Card>

                            </Col>

                        ))}

                    </Row>

                    {alunos.length === 0 && (
                        <p className="text-center text-muted">
                            Ainda não existem objetos.
                        </p>
                    )}

                    <p className="text-center mt-4">
                        <strong>
                            Número de objetos: {alunos.length}
                        </strong>
                    </p>

                    <h5>Código Python correspondente</h5>

                    <pre className="bg-dark text-light p-3 rounded">
                        <code>
                            {alunos.length > 0
                                ? alunos.map(aluno =>
                                    `aluno${aluno.id} = Aluno(${JSON.stringify(aluno.objeto.nome)}, ${aluno.objeto.idade})`
                                ).join("\n")
                                : "# Ainda não existem objetos"}
                        </code>
                    </pre>

                    <Button
                        variant="outline-secondary"
                        onClick={reiniciar}
                    >
                        <FaRedo className="me-2" />
                        Reiniciar simulador
                    </Button>

                </Card.Body>

            </Card>

            {/* 4. Avaliar */}

            <Questionario
                titulo="4. Avaliar conhecimentos"
                perguntas={questionarioClassesObjetos}
                tema="Classes e objetos"
            />

            <Button
                as={Link}
                to="/poo"
                variant="outline-success"
                className="mt-3"
            >
                Voltar à POO
            </Button>

        </Container>
    );
}

export default ClassesObjetos;