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
    FaDatabase,
    FaPlus,
    FaEdit,
    FaTrash
} from "react-icons/fa";

import { tiposDados } from "../../data/analiseModelacao";

import {
    guardarElemento
} from "../../services/servicoModelacao";

const entidadeVazia = {
    id: "",
    nome: "",
    descricao: "",
    atributos: []
};

const atributoVazio = {
    nome: "",
    tipo: "INTEGER",
    chave: "",
    obrigatorio: true
};

function GestorEntidades({ modelo, atualizarModelo }) {

    const [entidade, setEntidade] = useState({
        ...entidadeVazia
    });

    const [atributo, setAtributo] = useState({
        ...atributoVazio
    });

    const [indiceEdicao, setIndiceEdicao] = useState(-1);

    const [mensagem, setMensagem] = useState(null);

    function informar(texto, tipo = "success") {
        setMensagem({ texto, tipo });
    }

    function limparAtributo() {
        setAtributo({ ...atributoVazio });
        setIndiceEdicao(-1);
    }

    function limparEntidade() {
        setEntidade({
            ...entidadeVazia,
            atributos: []
        });

        limparAtributo();
    }

    function adicionarAtributo() {

        const nome = atributo.nome.trim();
        const tipo = atributo.tipo.trim();

        if (!nome || !tipo) {
            informar(
                "Indica o nome e o tipo do atributo.",
                "warning"
            );
            return;
        }

        const duplicado = entidade.atributos.some(
            (item, indice) =>
                indice !== indiceEdicao &&
                item.nome.toLowerCase() === nome.toLowerCase()
        );

        if (duplicado) {
            informar(
                "Já existe um atributo com esse nome.",
                "danger"
            );
            return;
        }

        const novoAtributo = {
            ...atributo,
            nome,
            tipo,
            obrigatorio:
                atributo.chave === "PK"
                    ? true
                    : atributo.obrigatorio
        };

        setEntidade(anterior => ({
            ...anterior,

            atributos:
                indiceEdicao === -1
                    ? [...anterior.atributos, novoAtributo]
                    : anterior.atributos.map(
                        (item, indice) =>
                            indice === indiceEdicao
                                ? novoAtributo
                                : item
                    )
        }));

        informar(
            indiceEdicao === -1
                ? "Atributo adicionado."
                : "Atributo atualizado."
        );

        limparAtributo();
    }

    function editarAtributo(item, indice) {
        setAtributo({ ...item });
        setIndiceEdicao(indice);
    }

    function removerAtributo(indice) {

        setEntidade(anterior => ({
            ...anterior,

            atributos: anterior.atributos.filter(
                (_, i) => i !== indice
            )
        }));

        limparAtributo();
    }

    function guardarEntidade() {

        const nome = entidade.nome.trim();

        if (!nome) {
            informar(
                "O nome da entidade é obrigatório.",
                "warning"
            );
            return;
        }

        if (!entidade.atributos.length) {
            informar(
                "Adiciona pelo menos um atributo.",
                "warning"
            );
            return;
        }

        const duplicada = modelo.entidades.some(
            item =>
                item.id !== entidade.id &&
                item.nome.toLowerCase() === nome.toLowerCase()
        );

        if (duplicada) {
            informar(
                "Já existe uma entidade com esse nome.",
                "danger"
            );
            return;
        }

        const temPK = entidade.atributos.some(
            item => item.chave === "PK"
        );

        if (!temPK) {
            informar(
                "Define pelo menos um atributo como chave primária.",
                "warning"
            );
            return;
        }

        atualizarModelo(anterior => ({
            ...anterior,

            entidades: guardarElemento(
                anterior.entidades,
                {
                    ...entidade,
                    nome
                },
                "EN"
            )
        }));

        informar("Entidade guardada.");

        limparEntidade();
    }

    function editarEntidade(item) {

        setEntidade(structuredClone(item));

        limparAtributo();

        informar(
            `A editar a entidade ${item.nome}.`,
            "info"
        );
    }

    function removerEntidade(id) {

        if (!window.confirm(
            "Eliminar a entidade e os seus relacionamentos?"
        )) {
            return;
        }

        atualizarModelo(anterior => ({
            ...anterior,

            entidades: anterior.entidades.filter(
                item => item.id !== id
            ),

            relacionamentos:
                anterior.relacionamentos.filter(
                    item =>
                        item.origem !== id &&
                        item.destino !== id
                )
        }));

        limparEntidade();

        informar("Entidade eliminada.");
    }

    return (
        <div>

            <h5 className="text-success">
                <FaDatabase className="me-2" />
                Modelação de entidades
            </h5>

            <p className="text-muted">
                Identifica as entidades, os atributos,
                os tipos de dados e as respetivas chaves.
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

            <Card className="mb-4">

                <Card.Header>
                    <strong>
                        {entidade.id
                            ? `Editar ${entidade.id}`
                            : "Nova entidade"}
                    </strong>
                </Card.Header>

                <Card.Body>

                    <Form.Group className="mb-3">

                        <Form.Label>
                            Nome da entidade
                        </Form.Label>

                        <Form.Control
                            value={entidade.nome}
                            placeholder="Ex.: Produtos"
                            onChange={e =>
                                setEntidade({
                                    ...entidade,
                                    nome: e.target.value
                                })
                            }
                        />

                    </Form.Group>

                    <Form.Group className="mb-4">

                        <Form.Label>Descrição</Form.Label>

                        <Form.Control
                            as="textarea"
                            rows={2}
                            value={entidade.descricao}
                            onChange={e =>
                                setEntidade({
                                    ...entidade,
                                    descricao: e.target.value
                                })
                            }
                        />

                    </Form.Group>

                    <h6 className="text-success">
                        Definição dos atributos
                    </h6>

                    <Row className="g-3 mb-3">

                        <Col md={4}>

                            <Form.Label>
                                Nome do atributo
                            </Form.Label>

                            <Form.Control
                                value={atributo.nome}
                                placeholder="Ex.: id"
                                onChange={e =>
                                    setAtributo({
                                        ...atributo,
                                        nome: e.target.value
                                    })
                                }
                            />

                        </Col>

                        <Col md={3}>

                            <Form.Label>
                                Tipo de dados
                            </Form.Label>

                            <Form.Control
                                list="tipos-dados-modelacao"
                                value={atributo.tipo}
                                onChange={e =>
                                    setAtributo({
                                        ...atributo,
                                        tipo: e.target.value
                                    })
                                }
                            />

                            <datalist id="tipos-dados-modelacao">
                                {tiposDados.map(tipo => (
                                    <option
                                        key={tipo}
                                        value={tipo}
                                    />
                                ))}
                            </datalist>

                        </Col>

                        <Col md={2}>

                            <Form.Label>Chave</Form.Label>

                            <Form.Select
                                value={atributo.chave}
                                onChange={e =>
                                    setAtributo({
                                        ...atributo,
                                        chave: e.target.value
                                    })
                                }
                            >
                                <option value="">
                                    Nenhuma
                                </option>

                                <option value="PK">PK</option>

                                <option value="FK">FK</option>

                                <option value="UK">UK</option>

                            </Form.Select>

                        </Col>

                        <Col md={3}>

                            <Form.Label>
                                Restrições
                            </Form.Label>

                            <Form.Check
                                label="Obrigatório"
                                checked={
                                    atributo.chave === "PK" ||
                                    atributo.obrigatorio
                                }
                                disabled={atributo.chave === "PK"}
                                onChange={e =>
                                    setAtributo({
                                        ...atributo,
                                        obrigatorio: e.target.checked
                                    })
                                }
                            />

                        </Col>

                    </Row>

                    <Button
                        variant="outline-success"
                        className="me-2 mb-3"
                        onClick={adicionarAtributo}
                    >
                        <FaPlus className="me-2" />

                        {indiceEdicao === -1
                            ? "Adicionar atributo"
                            : "Atualizar atributo"}

                    </Button>

                    <Button
                        variant="outline-secondary"
                        className="mb-3"
                        onClick={limparAtributo}
                    >
                        Limpar
                    </Button>

                    <Table responsive bordered hover>

                        <thead className="table-success">
                            <tr>
                                <th>Atributo</th>
                                <th>Tipo</th>
                                <th>Chave</th>
                                <th>Obrigatório</th>
                                <th>Ações</th>
                            </tr>
                        </thead>

                        <tbody>

                            {entidade.atributos.map(
                                (item, indice) => (

                                    <tr key={indice}>

                                        <td>{item.nome}</td>

                                        <td>{item.tipo}</td>

                                        <td>{item.chave || "—"}</td>

                                        <td>
                                            {item.obrigatorio
                                                ? "Sim"
                                                : "Não"}
                                        </td>

                                        <td>

                                            <Button
                                                size="sm"
                                                variant="outline-primary"
                                                className="me-2"
                                                title="Editar atributo"
                                                onClick={() =>
                                                    editarAtributo(
                                                        item,
                                                        indice
                                                    )
                                                }
                                            >
                                                <FaEdit />
                                            </Button>

                                            <Button
                                                size="sm"
                                                variant="outline-danger"
                                                title="Eliminar atributo"
                                                onClick={() =>
                                                    removerAtributo(indice)
                                                }
                                            >
                                                <FaTrash />
                                            </Button>

                                        </td>

                                    </tr>
                                )
                            )}

                            {!entidade.atributos.length && (
                                <tr>
                                    <td
                                        colSpan={5}
                                        className="text-center text-muted"
                                    >
                                        Ainda não existem atributos.
                                    </td>
                                </tr>
                            )}

                        </tbody>

                    </Table>

                    <Button
                        variant="success"
                        className="me-2"
                        onClick={guardarEntidade}
                    >
                        {entidade.id
                            ? "Atualizar entidade"
                            : "Adicionar entidade"}
                    </Button>

                    <Button
                        variant="outline-secondary"
                        onClick={limparEntidade}
                    >
                        Limpar entidade
                    </Button>

                </Card.Body>

            </Card>

            <h5 className="text-success">
                Entidades do projeto ({modelo.entidades.length})
            </h5>

            <Row className="g-3">

                {modelo.entidades.map(item => (

                    <Col lg={6} key={item.id}>

                        <Card className="h-100">

                            <Card.Header
                                className="text-white"
                                style={{ backgroundColor: "#18543e" }}
                            >
                                <FaDatabase className="me-2" />

                                {item.nome} — {item.id}

                            </Card.Header>

                            <Card.Body>

                                <p>{item.descricao}</p>

                                <Table responsive size="sm">

                                    <thead>
                                        <tr>
                                            <th>Atributo</th>
                                            <th>Tipo</th>
                                            <th>Chave</th>
                                            <th>Obrig.</th>
                                        </tr>
                                    </thead>

                                    <tbody>

                                        {item.atributos.map(
                                            (campo, indice) => (

                                                <tr key={indice}>

                                                    <td>{campo.nome}</td>

                                                    <td>{campo.tipo}</td>

                                                    <td>
                                                        {campo.chave || "—"}
                                                    </td>

                                                    <td>
                                                        {campo.obrigatorio
                                                            ? "Sim"
                                                            : "Não"}
                                                    </td>

                                                </tr>
                                            )
                                        )}

                                    </tbody>

                                </Table>

                                <Button
                                    size="sm"
                                    variant="outline-primary"
                                    className="me-2"
                                    onClick={() =>
                                        editarEntidade(item)
                                    }
                                >
                                    <FaEdit className="me-2" />
                                    Editar
                                </Button>

                                <Button
                                    size="sm"
                                    variant="outline-danger"
                                    onClick={() =>
                                        removerEntidade(item.id)
                                    }
                                >
                                    <FaTrash className="me-2" />
                                    Eliminar
                                </Button>

                            </Card.Body>

                        </Card>

                    </Col>

                ))}

            </Row>

            {!modelo.entidades.length && (
                <Alert variant="secondary">
                    Ainda não existem entidades no projeto.
                </Alert>
            )}

            <Alert variant="light" className="border mt-4">

                <strong>Legenda:</strong> PK — Primary Key;
                FK — Foreign Key; UK — Unique Key.

            </Alert>

        </div>
    );
}

export default GestorEntidades;