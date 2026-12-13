import { useState } from "react";

import {
    Alert,
    Button,
    Card,
    Col,
    Form,
    Row,
    Badge
} from "react-bootstrap";

import {
    FaDesktop,
    FaPlus,
    FaEdit,
    FaTrash,
    FaListAlt
} from "react-icons/fa";

import {
    guardarElemento
} from "../../services/servicoModelacao";

const interfaceVazia = {
    id: "",
    nome: "",
    descricao: "",
    componentes: ""
};

function GestorInterfaces({
    modelo,
    atualizarModelo
}) {

    const [interfaceAtual, setInterfaceAtual] =
        useState({ ...interfaceVazia });

    const [mensagem, setMensagem] =
        useState(null);

    function informar(texto, tipo = "success") {
        setMensagem({ texto, tipo });
    }

    function alterar(campo, valor) {
        setInterfaceAtual(anterior => ({
            ...anterior,
            [campo]: valor
        }));
    }

    function limpar() {
        setInterfaceAtual({
            ...interfaceVazia
        });
    }

    function guardar(e) {

        e.preventDefault();

        const nome = interfaceAtual.nome.trim();

        const descricao =
            interfaceAtual.descricao.trim();

        const componentes =
            interfaceAtual.componentes.trim();

        if (!nome || !descricao || !componentes) {

            informar(
                "Preenche o nome, a descrição e os componentes.",
                "warning"
            );

            return;
        }

        const duplicada = modelo.interfaces.some(
            item =>
                item.id !== interfaceAtual.id &&
                item.nome.toLowerCase() ===
                nome.toLowerCase()
        );

        if (duplicada) {

            informar(
                "Já existe uma interface com esse nome.",
                "danger"
            );

            return;
        }

        atualizarModelo(anterior => ({
            ...anterior,

            interfaces: guardarElemento(
                anterior.interfaces,
                {
                    ...interfaceAtual,
                    nome,
                    descricao,
                    componentes
                },
                "UI"
            )
        }));

        informar("Interface guardada.");

        limpar();
    }

    function editar(item) {

        setInterfaceAtual({ ...item });

        informar(
            `A editar a interface ${item.id}.`,
            "info"
        );
    }

    function eliminar(id) {

        if (!window.confirm(
            "Eliminar esta interface?"
        )) {
            return;
        }

        atualizarModelo(anterior => ({
            ...anterior,

            interfaces: anterior.interfaces.filter(
                item => item.id !== id
            )
        }));

        limpar();

        informar("Interface eliminada.");
    }

    return (
        <div>

            <h5 className="text-success">

                <FaDesktop className="me-2" />

                Planeamento de interfaces

            </h5>

            <p className="text-muted">

                Identifica os ecrãs da aplicação,
                os seus objetivos e os componentes
                necessários à interação com o utilizador.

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

                        {interfaceAtual.id
                            ? `Editar ${interfaceAtual.id}`
                            : "Nova interface"}

                    </strong>

                </Card.Header>

                <Card.Body>

                    <Form onSubmit={guardar}>

                        <Form.Group className="mb-3">

                            <Form.Label>
                                Nome da interface
                            </Form.Label>

                            <Form.Control
                                value={interfaceAtual.nome}
                                placeholder="Ex.: Gestão de clientes"
                                onChange={e =>
                                    alterar(
                                        "nome",
                                        e.target.value
                                    )
                                }
                            />

                        </Form.Group>

                        <Form.Group className="mb-3">

                            <Form.Label>
                                Descrição e objetivo
                            </Form.Label>

                            <Form.Control
                                as="textarea"
                                rows={3}
                                value={interfaceAtual.descricao}
                                placeholder="Descreve a finalidade deste ecrã."
                                onChange={e =>
                                    alterar(
                                        "descricao",
                                        e.target.value
                                    )
                                }
                            />

                        </Form.Group>

                        <Form.Group className="mb-3">

                            <Form.Label>
                                Componentes da interface
                            </Form.Label>

                            <Form.Control
                                as="textarea"
                                rows={4}
                                value={interfaceAtual.componentes}
                                placeholder="Ex.: Tabela, pesquisa, formulário, botões..."
                                onChange={e =>
                                    alterar(
                                        "componentes",
                                        e.target.value
                                    )
                                }
                            />

                            <Form.Text>

                                Identifica os campos, botões,
                                menus, tabelas, gráficos e
                                restantes elementos necessários.

                            </Form.Text>

                        </Form.Group>

                        <Button
                            type="submit"
                            variant="success"
                            className="me-2"
                        >

                            <FaPlus className="me-2" />

                            {interfaceAtual.id
                                ? "Atualizar interface"
                                : "Adicionar interface"}

                        </Button>

                        <Button
                            type="button"
                            variant="outline-secondary"
                            onClick={limpar}
                        >
                            Limpar
                        </Button>

                    </Form>

                </Card.Body>

            </Card>

            <h5 className="text-success mb-3">

                Interfaces do projeto
                ({modelo.interfaces.length})

            </h5>

            <Row className="g-3">

                {modelo.interfaces.map(item => (

                    <Col
                        md={6}
                        key={item.id}
                    >

                        <Card className="h-100 shadow-sm">

                            <Card.Header
                                className="text-white"
                                style={{
                                    backgroundColor: "#18543e"
                                }}
                            >

                                <FaDesktop className="me-2" />

                                {item.nome}

                            </Card.Header>

                            <Card.Body>

                                <Badge
                                    bg="success"
                                    className="mb-3"
                                >
                                    {item.id}
                                </Badge>

                                <h6 className="text-success">
                                    Objetivo
                                </h6>

                                <p style={{
                                    whiteSpace: "pre-wrap"
                                }}>
                                    {item.descricao}
                                </p>

                                <h6 className="text-success">

                                    <FaListAlt className="me-2" />

                                    Componentes

                                </h6>

                                <div
                                    className="bg-light border rounded p-3 mb-3"
                                    style={{
                                        whiteSpace: "pre-wrap"
                                    }}
                                >
                                    {item.componentes}
                                </div>

                            </Card.Body>

                            <Card.Footer className="bg-white">

                                <Button
                                    size="sm"
                                    variant="outline-primary"
                                    className="me-2"
                                    onClick={() => editar(item)}
                                >

                                    <FaEdit className="me-2" />

                                    Editar

                                </Button>

                                <Button
                                    size="sm"
                                    variant="outline-danger"
                                    onClick={() =>
                                        eliminar(item.id)
                                    }
                                >

                                    <FaTrash className="me-2" />

                                    Eliminar

                                </Button>

                            </Card.Footer>

                        </Card>

                    </Col>

                ))}

            </Row>

            {!modelo.interfaces.length && (

                <Alert variant="secondary">

                    Ainda não existem interfaces
                    definidas para este projeto.

                </Alert>

            )}

            <Alert variant="light" className="border mt-4">

                <h6 className="text-success">
                    Boas práticas de design de interfaces
                </h6>

                <ul className="mb-0">

                    <li>
                        Manter a consistência visual.
                    </li>

                    <li>
                        Utilizar uma navegação intuitiva.
                    </li>

                    <li>
                        Apresentar mensagens de erro claras.
                    </li>

                    <li>
                        Garantir a acessibilidade.
                    </li>

                    <li>
                        Adaptar a interface a diferentes ecrãs.
                    </li>

                    <li>
                        Validar os dados introduzidos.
                    </li>

                </ul>

            </Alert>

        </div>
    );
}

export default GestorInterfaces;