import { useState } from "react";

import {
    Alert,
    Button,
    Card,
    Col,
    Form,
    Row,
    Table
} from "react-bootstrap";

import {
    FaProjectDiagram,
    FaPlus,
    FaEdit,
    FaTrash
} from "react-icons/fa";

import {
    cardinalidades
} from "../../data/analiseModelacao";

import {
    guardarElemento
} from "../../services/servicoModelacao";

const relacionamentoVazio = {
    id: "",
    origem: "",
    destino: "",
    cardinalidade: "1:N",
    descricao: ""
};

function GestorRelacionamentos({
    modelo,
    atualizarModelo
}) {

    const [relacionamento, setRelacionamento] =
        useState({ ...relacionamentoVazio });

    const [mensagem, setMensagem] = useState(null);

    function informar(texto, tipo = "success") {
        setMensagem({ texto, tipo });
    }

    function alterar(campo, valor) {
        setRelacionamento(anterior => ({
            ...anterior,
            [campo]: valor
        }));
    }

    function limpar() {
        setRelacionamento({
            ...relacionamentoVazio
        });
    }

    function obterNome(id) {
        return modelo.entidades.find(
            item => item.id === id
        )?.nome || "Entidade inexistente";
    }

    function guardar() {

        const {
            origem,
            destino,
            cardinalidade,
            descricao
        } = relacionamento;

        if (
            !modelo.entidades.some(e => e.id === origem) ||
            !modelo.entidades.some(e => e.id === destino)
        ) {
            informar(
                "Seleciona as duas entidades.",
                "warning"
            );
            return;
        }

        if (origem === destino) {
            informar(
                "Nesta versão, seleciona entidades diferentes.",
                "warning"
            );
            return;
        }

        if (!cardinalidades.includes(cardinalidade)) {
            informar(
                "Cardinalidade inválida.",
                "warning"
            );
            return;
        }

        if (!descricao.trim()) {
            informar(
                "Descreve o relacionamento.",
                "warning"
            );
            return;
        }

        const duplicado = modelo.relacionamentos.some(
            item =>
                item.id !== relacionamento.id &&
                (
                    (
                        item.origem === origem &&
                        item.destino === destino
                    ) ||
                    (
                        item.origem === destino &&
                        item.destino === origem
                    )
                )
        );

        if (duplicado) {
            informar(
                "Já existe um relacionamento entre estas entidades.",
                "danger"
            );
            return;
        }

        atualizarModelo(anterior => ({
            ...anterior,

            relacionamentos: guardarElemento(
                anterior.relacionamentos,
                {
                    ...relacionamento,
                    descricao: descricao.trim()
                },
                "REL"
            )
        }));

        informar("Relacionamento guardado.");

        limpar();
    }

    function editar(item) {
        setRelacionamento({ ...item });

        informar(
            `A editar o relacionamento ${item.id}.`,
            "info"
        );
    }

    function eliminar(id) {

        if (!window.confirm(
            "Eliminar este relacionamento?"
        )) {
            return;
        }

        atualizarModelo(anterior => ({
            ...anterior,

            relacionamentos:
                anterior.relacionamentos.filter(
                    item => item.id !== id
                )
        }));

        limpar();

        informar("Relacionamento eliminado.");
    }

    return (
        <div>

            <h5 className="text-success">
                <FaProjectDiagram className="me-2" />
                Relacionamentos entre entidades
            </h5>

            <p className="text-muted">
                Define as associações entre as entidades
                e as respetivas cardinalidades.
            </p>

            {mensagem && (
                <Alert
                    variant={mensagem.tipo}
                    dismissible
                    onClose={() => setMensagem(null)}
                >
                    {mensagem.texto}
                </Alert>
            )}

            {modelo.entidades.length < 2 && (
                <Alert variant="warning">
                    Cria pelo menos duas entidades
                    antes de definir relacionamentos.
                </Alert>
            )}

            <Card className="mb-4">

                <Card.Header>
                    <strong>
                        {relacionamento.id
                            ? `Editar ${relacionamento.id}`
                            : "Novo relacionamento"}
                    </strong>
                </Card.Header>

                <Card.Body>

                    <Row className="g-3 mb-3">

                        <Col md={5}>

                            <Form.Label>
                                Entidade de origem
                            </Form.Label>

                            <Form.Select
                                value={relacionamento.origem}
                                onChange={e =>
                                    alterar(
                                        "origem",
                                        e.target.value
                                    )
                                }
                            >
                                <option value="">
                                    Selecionar entidade
                                </option>

                                {modelo.entidades.map(item => (
                                    <option
                                        key={item.id}
                                        value={item.id}
                                    >
                                        {item.nome}
                                    </option>
                                ))}

                            </Form.Select>

                        </Col>

                        <Col md={2}>

                            <Form.Label>
                                Cardinalidade
                            </Form.Label>

                            <Form.Select
                                value={
                                    relacionamento.cardinalidade
                                }
                                onChange={e =>
                                    alterar(
                                        "cardinalidade",
                                        e.target.value
                                    )
                                }
                            >
                                {cardinalidades.map(item => (
                                    <option key={item}>
                                        {item}
                                    </option>
                                ))}

                            </Form.Select>

                        </Col>

                        <Col md={5}>

                            <Form.Label>
                                Entidade de destino
                            </Form.Label>

                            <Form.Select
                                value={relacionamento.destino}
                                onChange={e =>
                                    alterar(
                                        "destino",
                                        e.target.value
                                    )
                                }
                            >
                                <option value="">
                                    Selecionar entidade
                                </option>

                                {modelo.entidades.map(item => (
                                    <option
                                        key={item.id}
                                        value={item.id}
                                    >
                                        {item.nome}
                                    </option>
                                ))}

                            </Form.Select>

                        </Col>

                    </Row>

                    <Form.Group className="mb-3">

                        <Form.Label>
                            Descrição do relacionamento
                        </Form.Label>

                        <Form.Control
                            as="textarea"
                            rows={2}
                            placeholder="Ex.: Um cliente pode efetuar várias vendas."
                            value={relacionamento.descricao}
                            onChange={e =>
                                alterar(
                                    "descricao",
                                    e.target.value
                                )
                            }
                        />

                    </Form.Group>

                    <Button
                        variant="success"
                        className="me-2"
                        disabled={modelo.entidades.length < 2}
                        onClick={guardar}
                    >
                        <FaPlus className="me-2" />

                        {relacionamento.id
                            ? "Atualizar relacionamento"
                            : "Adicionar relacionamento"}

                    </Button>

                    <Button
                        variant="outline-secondary"
                        onClick={limpar}
                    >
                        Limpar
                    </Button>

                </Card.Body>

            </Card>

            <h5 className="text-success">
                Relacionamentos do projeto
                ({modelo.relacionamentos.length})
            </h5>

            <Table responsive bordered hover>

                <thead className="table-success">
                    <tr>
                        <th>ID</th>
                        <th>Origem</th>
                        <th>Cardinalidade</th>
                        <th>Destino</th>
                        <th>Descrição</th>
                        <th>Ações</th>
                    </tr>
                </thead>

                <tbody>

                    {modelo.relacionamentos.map(item => (

                        <tr key={item.id}>

                            <td>{item.id}</td>

                            <td>{obterNome(item.origem)}</td>

                            <td className="text-center">
                                <strong>
                                    {item.cardinalidade}
                                </strong>
                            </td>

                            <td>{obterNome(item.destino)}</td>

                            <td>{item.descricao}</td>

                            <td>

                                <Button
                                    size="sm"
                                    variant="outline-primary"
                                    className="me-2"
                                    title="Editar"
                                    onClick={() => editar(item)}
                                >
                                    <FaEdit />
                                </Button>

                                <Button
                                    size="sm"
                                    variant="outline-danger"
                                    title="Eliminar"
                                    onClick={() =>
                                        eliminar(item.id)
                                    }
                                >
                                    <FaTrash />
                                </Button>

                            </td>

                        </tr>
                    ))}

                    {!modelo.relacionamentos.length && (
                        <tr>
                            <td
                                colSpan={6}
                                className="text-center text-muted"
                            >
                                Ainda não existem relacionamentos.
                            </td>
                        </tr>
                    )}

                </tbody>

            </Table>

            <Alert variant="light" className="border">

                <strong>Cardinalidades:</strong>

                <div>1:1 — Um para um.</div>

                <div>1:N — Um para muitos.</div>

                <div>N:M — Muitos para muitos.</div>

                <hr />

                Num modelo relacional, uma associação N:M
                é normalmente implementada através de
                uma tabela associativa.

            </Alert>

        </div>
    );
}

export default GestorRelacionamentos;