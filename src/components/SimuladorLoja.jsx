import { useState } from "react";

import {
    Card,
    Row,
    Col,
    Form,
    Button,
    Alert,
    Badge,
    Table,
    Modal
} from "react-bootstrap";

import {
    FaShoppingCart,
    FaLaptop,
    FaTshirt,
    FaBook,
    FaPlus,
    FaTrash,
    FaBoxes,
    FaEuroSign,
    FaHistory,
    FaRedo,
    FaCode,
    FaBoxOpen
} from "react-icons/fa";

import {
    criarCatalogo,
    criarProduto,
    copiarProduto
} from "../utils/produtos";


// Formatação monetária

function formatarEuros(valor) {
    return valor.toLocaleString("pt-PT", {
        style: "currency",
        currency: "EUR"
    });
}


// Configuração das categorias

const categorias = {
    "Eletrónica": {
        icone: FaLaptop,
        campo: "Garantia (meses)",
        placeholder: "Ex.: 36"
    },
    "Roupa": {
        icone: FaTshirt,
        campo: "Tamanho",
        placeholder: "Ex.: L"
    },
    "Livro": {
        icone: FaBook,
        campo: "Autor",
        placeholder: "Nome do autor"
    }
};


const formularioInicial = {
    categoria: "Eletrónica",
    nome: "",
    preco: "",
    stock: "",
    detalhe: ""
};


// Componente principal

function SimuladorLoja() {

    const [produtos, setProdutos] = useState(criarCatalogo);

    const [formulario, setFormulario] = useState({
        ...formularioInicial
    });

    const [proximoId, setProximoId] = useState(4);

    const [quantidades, setQuantidades] = useState({});

    const [historico, setHistorico] = useState([]);

    const [mensagem, setMensagem] = useState("");

    const [tipoMensagem, setTipoMensagem] = useState("success");

    const [produtoEliminar, setProdutoEliminar] = useState(null);


    // Indicadores calculados a partir dos dados

    const totalStock = produtos.reduce(
        (total, produto) =>
            total + produto.consultarStock(),
        0
    );

    const totalVendas = historico.reduce(
        (total, venda) =>
            total + venda.quantidade,
        0
    );

    const receita = historico.reduce(
        (total, venda) =>
            total + Math.round(venda.total * 100),
        0
    ) / 100;


    // Apresentar mensagens

    function mostrarMensagem(texto, tipo = "success") {

        setMensagem(texto);
        setTipoMensagem(tipo);
    }


    // Atualizar formulário

    function atualizarCampo(evento) {

        const { name, value } = evento.target;

        setFormulario(anterior => ({

            ...anterior,

            [name]: value,

            ...(name === "categoria"
                ? { detalhe: "" }
                : {})

        }));
    }


    // Adicionar produto

    function adicionarProduto(evento) {

        evento.preventDefault();

        try {

            if (
                !formulario.nome.trim() ||
                !formulario.preco.trim() ||
                !formulario.stock.trim() ||
                !formulario.detalhe.trim()
            ) {
                throw new Error(
                    "Preenche todos os campos."
                );
            }

            const novoProduto = criarProduto(
                formulario.categoria,
                proximoId,
                formulario.nome,
                Number(formulario.preco),
                Number(formulario.stock),
                formulario.detalhe
            );

            setProdutos(anterior => [
                ...anterior,
                novoProduto
            ]);

            setProximoId(anterior => anterior + 1);

            setFormulario({
                ...formularioInicial,
                categoria: formulario.categoria
            });

            mostrarMensagem(
                "Produto adicionado com sucesso."
            );

        } catch (erro) {

            mostrarMensagem(
                erro.message,
                "danger"
            );
        }
    }


    // Atualizar quantidade selecionada

    function atualizarQuantidade(id, valor) {

        setQuantidades(anterior => ({
            ...anterior,
            [id]: valor
        }));
    }


    // Executar venda ou reposição de stock

    function executarOperacao(id, operacao) {

        const produto = produtos.find(
            p => p.consultarId() === id
        );

        if (!produto) {
            mostrarMensagem(
                "Produto não encontrado.",
                "danger"
            );
            return;
        }

        const quantidade = Number(
            quantidades[id] ?? 1
        );

        try {

            // Criar uma nova instância para evitar
            // alterações diretas ao estado React

            const copia = copiarProduto(produto);

            const resultado = operacao === "vender"
                ? copia.vender(quantidade)
                : copia.reporStock(quantidade);

            if (!resultado.sucesso) {

                mostrarMensagem(
                    resultado.mensagem,
                    "danger"
                );

                return;
            }

            setProdutos(anterior =>

                anterior.map(p =>
                    p.consultarId() === id
                        ? copia
                        : p
                )

            );

            if (operacao === "vender") {

                const venda = {
                    id: crypto.randomUUID(),
                    produto: copia.consultarNome(),
                    quantidade: resultado.quantidade,
                    total: resultado.total,
                    hora: new Date().toLocaleTimeString(
                        "pt-PT"
                    )
                };

                setHistorico(anterior => [
                    venda,
                    ...anterior
                ]);
            }

            mostrarMensagem(resultado.mensagem);

        } catch (erro) {

            mostrarMensagem(
                erro.message,
                "danger"
            );
        }
    }


    // Confirmar eliminação

    function eliminarProduto() {

        if (!produtoEliminar) return;

        const id = produtoEliminar.consultarId();

        setProdutos(anterior =>
            anterior.filter(
                produto => produto.consultarId() !== id
            )
        );

        setQuantidades(anterior => {

            const copia = { ...anterior };

            delete copia[id];

            return copia;
        });

        setProdutoEliminar(null);

        mostrarMensagem(
            "Produto eliminado com sucesso."
        );
    }


    // Reiniciar aplicação

    function reiniciar() {

        setProdutos(criarCatalogo());

        setFormulario({
            ...formularioInicial
        });

        setProximoId(4);
        setQuantidades({});
        setHistorico([]);
        setMensagem("");
        setTipoMensagem("success");
        setProdutoEliminar(null);
    }


    // Configuração dos indicadores

    const indicadores = [
        {
            titulo: "Produtos",
            valor: produtos.length,
            icone: FaBoxOpen
        },
        {
            titulo: "Unidades em stock",
            valor: totalStock,
            icone: FaBoxes
        },
        {
            titulo: "Unidades vendidas",
            valor: totalVendas,
            icone: FaShoppingCart
        },
        {
            titulo: "Receita de vendas",
            valor: formatarEuros(receita),
            icone: FaEuroSign
        }
    ];


    return (

        <div className="my-4">

            {/* Cabeçalho */}

            <div className="text-center mb-4">

                <FaShoppingCart
                    size={55}
                    color="#247650"
                />

                <h3 className="text-success mt-3">
                    CodeLab Shop
                </h3>

                <p className="text-muted">
                    Sistema de Gestão de Produtos
                </p>

            </div>


            {/* Indicadores */}

            <Row className="g-3 mb-4">

                {indicadores.map(indicador => {

                    const Icone = indicador.icone;

                    return (

                        <Col
                            key={indicador.titulo}
                            xs={6}
                            lg={3}
                        >

                            <Card className="shadow-sm h-100">

                                <Card.Body className="text-center">

                                    <Icone
                                        size={30}
                                        color="#247650"
                                        className="mb-2"
                                    />

                                    <h3
                                        className="text-success"
                                        style={{
                                            overflowWrap: "anywhere"
                                        }}
                                    >
                                        {indicador.valor}
                                    </h3>

                                    <p className="text-muted small mb-0">
                                        {indicador.titulo}
                                    </p>

                                </Card.Body>

                            </Card>

                        </Col>

                    );
                })}

            </Row>


            {/* Formulário de criação */}

            <Card className="shadow-sm mb-4">

                <Card.Header className="bg-success text-white">

                    <FaPlus className="me-2" />

                    Adicionar produto

                </Card.Header>

                <Card.Body>

                    <Form
                        onSubmit={adicionarProduto}
                        noValidate
                    >

                        <Row className="g-3">

                            <Col md={6}>

                                <Form.Group controlId="lojaCategoria">

                                    <Form.Label>
                                        Categoria
                                    </Form.Label>

                                    <Form.Select
                                        name="categoria"
                                        value={formulario.categoria}
                                        onChange={atualizarCampo}
                                    >

                                        {Object.keys(categorias).map(
                                            categoria => (

                                                <option
                                                    key={categoria}
                                                    value={categoria}
                                                >
                                                    {categoria}
                                                </option>

                                            )
                                        )}

                                    </Form.Select>

                                </Form.Group>

                            </Col>

                            <Col md={6}>

                                <Form.Group controlId="lojaNome">

                                    <Form.Label>
                                        Nome do produto
                                    </Form.Label>

                                    <Form.Control
                                        name="nome"
                                        value={formulario.nome}
                                        onChange={atualizarCampo}
                                        placeholder="Nome do produto"
                                    />

                                </Form.Group>

                            </Col>

                            <Col md={4}>

                                <Form.Group controlId="lojaPreco">

                                    <Form.Label>
                                        Preço (€)
                                    </Form.Label>

                                    <Form.Control
                                        type="number"
                                        name="preco"
                                        min="0.01"
                                        step="0.01"
                                        value={formulario.preco}
                                        onChange={atualizarCampo}
                                        placeholder="0.00"
                                    />

                                </Form.Group>

                            </Col>

                            <Col md={4}>

                                <Form.Group controlId="lojaStock">

                                    <Form.Label>
                                        Stock inicial
                                    </Form.Label>

                                    <Form.Control
                                        type="number"
                                        name="stock"
                                        min="0"
                                        step="1"
                                        value={formulario.stock}
                                        onChange={atualizarCampo}
                                        placeholder="0"
                                    />

                                </Form.Group>

                            </Col>

                            <Col md={4}>

                                <Form.Group controlId="lojaDetalhe">

                                    <Form.Label>

                                        {
                                            categorias[
                                                formulario.categoria
                                            ].campo
                                        }

                                    </Form.Label>

                                    <Form.Control
                                        type={
                                            formulario.categoria === "Eletrónica"
                                                ? "number"
                                                : "text"
                                        }
                                        name="detalhe"
                                        min={
                                            formulario.categoria === "Eletrónica"
                                                ? 1
                                                : undefined
                                        }
                                        step={
                                            formulario.categoria === "Eletrónica"
                                                ? 1
                                                : undefined
                                        }
                                        value={formulario.detalhe}
                                        onChange={atualizarCampo}
                                        placeholder={
                                            categorias[
                                                formulario.categoria
                                            ].placeholder
                                        }
                                    />

                                </Form.Group>

                            </Col>

                        </Row>

                        <Button
                            type="submit"
                            variant="success"
                            className="mt-3"
                        >

                            <FaPlus className="me-2" />

                            Adicionar produto

                        </Button>

                    </Form>

                </Card.Body>

            </Card>


            {/* Mensagens */}

            {mensagem && (

                <Alert
                    variant={tipoMensagem}
                    dismissible
                    onClose={() => setMensagem("")}
                >
                    {mensagem}
                </Alert>

            )}


            {/* Catálogo */}

            <h4 className="text-success mb-3">

                <FaBoxes className="me-2" />

                Catálogo de produtos

            </h4>

            {produtos.length === 0 && (

                <Alert variant="warning">
                    Não existem produtos no catálogo.
                </Alert>

            )}

            <Row className="g-3 mb-4">

                {produtos.map(produto => {

                    const dados = produto.consultarDados();

                    const Icone =
                        categorias[dados.categoria].icone;

                    return (

                        <Col
                            key={dados.id}
                            xs={12}
                            md={6}
                            lg={4}
                        >

                            <Card className="shadow-sm h-100">

                                <Card.Body>

                                    <div className="text-center">

                                        <Icone
                                            size={45}
                                            color="#247650"
                                            className="mb-3"
                                        />

                                        <h5>
                                            {dados.nome}
                                        </h5>

                                        <Badge bg="secondary">

                                            {dados.categoria}

                                        </Badge>

                                        <p className="text-muted small mt-2">

                                            {dados.detalhe}

                                        </p>

                                        <p className="text-muted text-decoration-line-through mb-0">

                                            {formatarEuros(dados.preco)}

                                        </p>

                                        <h3 className="text-success">

                                            {
                                                formatarEuros(
                                                    dados.precoFinal
                                                )
                                            }

                                        </h3>

                                        <Badge bg="success">

                                            Desconto de{" "}
                                            {Math.round(dados.desconto * 100)}%

                                        </Badge>

                                    </div>

                                    <hr />

                                    <p>

                                        Stock disponível:{" "}

                                        <Badge
                                            bg={
                                                dados.stock > 0
                                                    ? "success"
                                                    : "danger"
                                            }
                                        >
                                            {dados.stock}
                                        </Badge>

                                    </p>

                                    <Form.Group
                                        controlId={`quantidade-${dados.id}`}
                                        className="mb-3"
                                    >

                                        <Form.Label>
                                            Quantidade
                                        </Form.Label>

                                        <Form.Control
                                            type="number"
                                            min="1"
                                            step="1"
                                            value={
                                                quantidades[dados.id] ?? 1
                                            }
                                            onChange={evento =>
                                                atualizarQuantidade(
                                                    dados.id,
                                                    evento.target.value
                                                )
                                            }
                                        />

                                    </Form.Group>

                                    <div className="d-grid gap-2">

                                        <Button
                                            variant="success"
                                            onClick={() =>
                                                executarOperacao(
                                                    dados.id,
                                                    "vender"
                                                )
                                            }
                                        >

                                            <FaShoppingCart className="me-2" />

                                            Vender

                                        </Button>

                                        <Button
                                            variant="outline-success"
                                            onClick={() =>
                                                executarOperacao(
                                                    dados.id,
                                                    "repor"
                                                )
                                            }
                                        >

                                            <FaPlus className="me-2" />

                                            Repor stock

                                        </Button>

                                        <Button
                                            variant="outline-danger"
                                            onClick={() =>
                                                setProdutoEliminar(produto)
                                            }
                                        >

                                            <FaTrash className="me-2" />

                                            Eliminar produto

                                        </Button>

                                    </div>

                                </Card.Body>

                            </Card>

                        </Col>

                    );

                })}

            </Row>


            {/* Histórico de vendas */}

            <Card className="shadow-sm mb-4">

                <Card.Header className="bg-dark text-white">

                    <FaHistory className="me-2" />

                    Histórico de vendas

                </Card.Header>

                <Card.Body>

                    {historico.length === 0 ? (

                        <p className="text-muted mb-0">
                            Ainda não foram efetuadas vendas.
                        </p>

                    ) : (

                        <Table
                            responsive
                            striped
                            hover
                            className="mb-0"
                        >

                            <thead className="table-success">

                                <tr>
                                    <th>Hora</th>
                                    <th>Produto</th>
                                    <th>Quantidade</th>
                                    <th>Total</th>
                                </tr>

                            </thead>

                            <tbody>

                                {historico.map(venda => (

                                    <tr key={venda.id}>

                                        <td>{venda.hora}</td>

                                        <td>{venda.produto}</td>

                                        <td>{venda.quantidade}</td>

                                        <td>

                                            {formatarEuros(venda.total)}

                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                            <tfoot>

                                <tr className="table-success">

                                    <th colSpan={2}>
                                        Total
                                    </th>

                                    <th>
                                        {totalVendas}
                                    </th>

                                    <th>
                                        {formatarEuros(receita)}
                                    </th>

                                </tr>

                            </tfoot>

                        </Table>

                    )}

                </Card.Body>

            </Card>


            {/* Demonstração de polimorfismo */}

            <Card className="shadow-sm mb-4">

                <Card.Body>

                    <h5 className="text-success">

                        <FaCode className="me-2" />

                        Polimorfismo em ação

                    </h5>

                    <pre className="bg-dark text-light p-3 rounded">

                        <code>{`produtos.forEach(produto => {

    console.log(
        produto.consultarNome(),
        produto.calcularPrecoFinal()
    );

});`}</code>

                    </pre>

                    <h6>Resultado atual</h6>

                    <pre className="bg-light border p-3 rounded mb-0">

                        <code>{

                            produtos.length > 0

                                ? produtos.map(produto =>

                                    `${produto.consultarNome()} — ${formatarEuros(
                                        produto.calcularPrecoFinal()
                                    )
                                    }`

                                ).join("\n")

                                : "Catálogo vazio."

                        }</code>

                    </pre>

                </Card.Body>

            </Card>


            {/* Conclusão pedagógica */}

            <Alert variant="success">

                <h5>Os quatro pilares da POO em ação</h5>

                <p>
                    <strong>Abstração:</strong>{" "}
                    representação das características
                    essenciais de um produto.
                </p>

                <p>
                    <strong>Encapsulamento:</strong>{" "}
                    proteção do preço e do stock através
                    de atributos privados.
                </p>

                <p>
                    <strong>Herança:</strong>{" "}
                    reutilização da classe Produto
                    pelas diferentes categorias.
                </p>

                <p className="mb-0">
                    <strong>Polimorfismo:</strong>{" "}
                    cálculo de descontos específicos
                    através de uma interface comum.
                </p>

            </Alert>


            {/* Reiniciar aplicação */}

            <Button
                variant="outline-secondary"
                onClick={reiniciar}
            >

                <FaRedo className="me-2" />

                Reiniciar aplicação

            </Button>


            {/* Modal de confirmação */}

            <Modal
                show={produtoEliminar !== null}
                onHide={() => setProdutoEliminar(null)}
                centered
            >

                <Modal.Header closeButton>

                    <Modal.Title>
                        Confirmar eliminação
                    </Modal.Title>

                </Modal.Header>

                <Modal.Body>

                    Pretendes eliminar o produto{" "}

                    <strong>

                        {produtoEliminar?.consultarNome()}

                    </strong>

                    ?

                    <p className="text-muted small mt-3 mb-0">

                        O histórico de vendas será mantido.

                    </p>

                </Modal.Body>

                <Modal.Footer>

                    <Button
                        variant="secondary"
                        onClick={() => setProdutoEliminar(null)}
                    >

                        Cancelar

                    </Button>

                    <Button
                        variant="danger"
                        onClick={eliminarProduto}
                    >

                        Eliminar

                    </Button>

                </Modal.Footer>

            </Modal>

        </div>

    );
}

export default SimuladorLoja;