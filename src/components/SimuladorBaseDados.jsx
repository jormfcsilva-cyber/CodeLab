
import { useState } from "react";

import {
    Card,
    Row,
    Col,
    Form,
    Button,
    Table,
    Alert
} from "react-bootstrap";

import {
    FaDatabase,
    FaTable,
    FaList,
    FaColumns,
    FaPlus,
    FaTrash,
    FaSearch,
    FaRedo,
    FaChartBar
} from "react-icons/fa";

const alunosIniciais = [
    { id: 1, nome: "Ana Silva", idade: 17, curso: "TGPSI" },
    { id: 2, nome: "Miguel Santos", idade: 18, curso: "TGPSI" },
    { id: 3, nome: "Beatriz Costa", idade: 17, curso: "Multimédia" },
    { id: 4, nome: "Pedro Sousa", idade: 19, curso: "TGPSI" }
];

function SimuladorBaseDados() {

    const [alunos, setAlunos] = useState(alunosIniciais);
    const [nome, setNome] = useState("");
    const [idade, setIdade] = useState("18");
    const [curso, setCurso] = useState("TGPSI");
    const [pesquisa, setPesquisa] = useState("");
    const [proximoId, setProximoId] = useState(5);
    const [mensagem, setMensagem] = useState("");
    const [tipoMensagem, setTipoMensagem] = useState("success");

    const alunosFiltrados = alunos.filter(aluno =>
        aluno.nome.toLowerCase().includes(
            pesquisa.toLowerCase()
        )
    );

    const mediaIdades = alunos.length > 0
        ? alunos.reduce(
            (total, aluno) => total + aluno.idade, 0
        ) / alunos.length
        : 0;

    const totalTGPSI = alunos.filter(
        aluno => aluno.curso === "TGPSI"
    ).length;

    function inserirAluno(evento) {

        evento.preventDefault();

        const idadeNumerica = Number(idade);

        if (
            nome.trim() === "" ||
            !Number.isInteger(idadeNumerica) ||
            idadeNumerica < 1 ||
            idadeNumerica > 120
        ) {
            setMensagem("Introduz um nome e uma idade válida.");
            setTipoMensagem("danger");
            return;
        }

        const novoAluno = {
            id: proximoId,
            nome: nome.trim(),
            idade: idadeNumerica,
            curso: curso
        };

        setAlunos(anteriores => [...anteriores, novoAluno]);
        setProximoId(anterior => anterior + 1);
        setNome("");
        setPesquisa("");

        setMensagem("Registo inserido com sucesso.");
        setTipoMensagem("success");
    }

    function eliminarAluno(id) {

        if (!window.confirm("Pretendes eliminar este registo?")) {
            return;
        }

        setAlunos(anteriores =>
            anteriores.filter(aluno => aluno.id !== id)
        );

        setMensagem("Registo eliminado com sucesso.");
        setTipoMensagem("success");
    }

    function reiniciar() {

        setAlunos(alunosIniciais);
        setNome("");
        setIdade("18");
        setCurso("TGPSI");
        setPesquisa("");
        setProximoId(5);
        setMensagem("");
    }

    return (

        <Card className="shadow-sm">

            <Card.Header className="bg-success text-white">
                <FaDatabase className="me-2" />
                Base de dados — Gestão Escolar
            </Card.Header>

            <Card.Body>

                <Row className="g-3 mb-4">

                    <Col xs={4}>
                        <Card className="text-center h-100 bg-light">
                            <Card.Body>
                                <FaTable size={28} color="#247650" />
                                <h3 className="mt-2 text-success">1</h3>
                                Tabelas
                            </Card.Body>
                        </Card>
                    </Col>

                    <Col xs={4}>
                        <Card className="text-center h-100 bg-light">
                            <Card.Body>
                                <FaList size={28} color="#247650" />
                                <h3 className="mt-2 text-success">
                                    {alunos.length}
                                </h3>
                                Registos
                            </Card.Body>
                        </Card>
                    </Col>

                    <Col xs={4}>
                        <Card className="text-center h-100 bg-light">
                            <Card.Body>
                                <FaColumns size={28} color="#247650" />
                                <h3 className="mt-2 text-success">4</h3>
                                Campos
                            </Card.Body>
                        </Card>
                    </Col>

                </Row>

                <h5>
                    <FaTable className="me-2 text-success" />
                    Tabela: Alunos
                </h5>

                <Form.Group className="mb-3">
                    <Form.Label>
                        <FaSearch className="me-2" />
                        Pesquisar aluno
                    </Form.Label>

                    <Form.Control
                        type="text"
                        placeholder="Introduz um nome..."
                        value={pesquisa}
                        onChange={e => setPesquisa(e.target.value)}
                    />
                </Form.Group>

                <Table striped bordered hover responsive>

                    <thead className="table-success">
                        <tr>
                            <th>ID</th>
                            <th>Nome</th>
                            <th>Idade</th>
                            <th>Curso</th>
                            <th>Ações</th>
                        </tr>
                    </thead>

                    <tbody>

                        {alunosFiltrados.map(aluno => (

                            <tr key={aluno.id}>
                                <td>{aluno.id}</td>
                                <td>{aluno.nome}</td>
                                <td>{aluno.idade}</td>
                                <td>{aluno.curso}</td>

                                <td>
                                    <Button
                                        variant="outline-danger"
                                        size="sm"
                                        aria-label={`Eliminar ${aluno.nome}`}
                                        onClick={() =>
                                            eliminarAluno(aluno.id)
                                        }
                                    >
                                        <FaTrash />
                                    </Button>
                                </td>
                            </tr>

                        ))}

                        {alunosFiltrados.length === 0 && (
                            <tr>
                                <td colSpan={5} className="text-center">
                                    Nenhum registo encontrado.
                                </td>
                            </tr>
                        )}

                    </tbody>

                </Table>

                <p className="text-muted">
                    Registos apresentados: {alunosFiltrados.length}
                    {" / "}
                    {alunos.length}
                </p>

                <hr />

                <h5>
                    <FaPlus className="me-2 text-success" />
                    Inserir novo registo
                </h5>

                <Form onSubmit={inserirAluno}>

                    <Row className="g-3">

                        <Col md={6}>
                            <Form.Group>
                                <Form.Label>Nome</Form.Label>
                                <Form.Control
                                    value={nome}
                                    onChange={e => setNome(e.target.value)}
                                    placeholder="Nome do aluno"
                                    required
                                />
                            </Form.Group>
                        </Col>

                        <Col md={2}>
                            <Form.Group>
                                <Form.Label>Idade</Form.Label>
                                <Form.Control
                                    type="number"
                                    min="1"
                                    max="120"
                                    step="1"
                                    value={idade}
                                    onChange={e => setIdade(e.target.value)}
                                    required
                                />
                            </Form.Group>
                        </Col>

                        <Col md={4}>
                            <Form.Group>
                                <Form.Label>Curso</Form.Label>

                                <Form.Select
                                    value={curso}
                                    onChange={e => setCurso(e.target.value)}
                                >
                                    <option>TGPSI</option>
                                    <option>Multimédia</option>
                                    <option>Gestão</option>
                                </Form.Select>

                            </Form.Group>
                        </Col>

                    </Row>

                    <Button
                        type="submit"
                        variant="success"
                        className="mt-3"
                    >
                        <FaPlus className="me-2" />
                        Inserir registo
                    </Button>

                </Form>

                {mensagem && (
                    <Alert variant={tipoMensagem} className="mt-3">
                        {mensagem}
                    </Alert>
                )}

                <hr />

                <h5>
                    <FaChartBar className="me-2 text-success" />
                    Transformar dados em informação
                </h5>

                <Row className="g-3 mt-1">

                    <Col md={4}>
                        <Card className="text-center bg-light h-100">
                            <Card.Body>
                                <h3 className="text-success">
                                    {alunos.length}
                                </h3>
                                Total de alunos
                            </Card.Body>
                        </Card>
                    </Col>

                    <Col md={4}>
                        <Card className="text-center bg-light h-100">
                            <Card.Body>
                                <h3 className="text-success">
                                    {alunos.length > 0
                                        ? mediaIdades.toFixed(1)
                                        : "—"}
                                </h3>
                                Média de idades
                            </Card.Body>
                        </Card>
                    </Col>

                    <Col md={4}>
                        <Card className="text-center bg-light h-100">
                            <Card.Body>
                                <h3 className="text-success">
                                    {totalTGPSI}
                                </h3>
                                Alunos de TGPSI
                            </Card.Body>
                        </Card>
                    </Col>

                </Row>

                <Alert variant="info" className="mt-4">
                    Os dados individuais, quando organizados e
                    processados, permitem obter informação útil
                    para a tomada de decisões.
                </Alert>

                <Button variant="outline-success" onClick={reiniciar}>
                    <FaRedo className="me-2" />
                    Reiniciar simulador
                </Button>

            </Card.Body>

        </Card>
    );
}

export default SimuladorBaseDados;
