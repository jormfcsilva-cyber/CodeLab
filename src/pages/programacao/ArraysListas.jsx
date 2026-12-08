
import { useState } from "react";

import {
    Container,
    Card,
    Table,
    Form,
    Row,
    Col,
    Button,
    Alert,
    ProgressBar
} from "react-bootstrap";

import { FaListOl } from "react-icons/fa";
import { Link } from "react-router-dom";

import VisualizadorArray from "../../components/VisualizadorArray";

import GraficoBubbleSort from "../../components/GraficoBubbleSort";

import {
    inserirElemento,
    removerElemento,
    pesquisarElemento,
    calcularSoma,
    calcularMedia,
    obterMinimo,
    obterMaximo,
    bubbleSort
} from "../../utils/arrays";

import Questionario from "../../components/Questionario";
import questionarioArrays from "../../data/questionarioArrays";

function ArraysListas() {

    const listaInicial = [35, 12, 48, 7, 23];

    const [lista, setLista] = useState(listaInicial);
    const [valor, setValor] = useState("");
    const [pesquisa, setPesquisa] = useState("");
    const [indiceAtivo, setIndiceAtivo] = useState(-1);
    const [mensagem, setMensagem] = useState("");
    const [erro, setErro] = useState("");

    // Estados do algoritmo Bubble Sort
    const [i, setI] = useState(0);
    const [j, setJ] = useState(0);
    const [comparacoes, setComparacoes] = useState(0);
    const [trocas, setTrocas] = useState(0);
    const [indicesComparados, setIndicesComparados] = useState([]);
    const [ordenado, setOrdenado] = useState(false);

    function reiniciarOrdenacao() {
        setI(0);
        setJ(0);
        setComparacoes(0);
        setTrocas(0);
        setIndicesComparados([]);
        setOrdenado(false);
    }

    function atualizarLista(novaLista) {
        setLista(novaLista);
        setIndiceAtivo(-1);
        setErro("");
        setMensagem("");
        reiniciarOrdenacao();
    }

    function inserir() {

        const numero = Number(valor);

        if (valor.trim() === "" || !Number.isFinite(numero)) {
            setErro("Introduz um número válido.");
            return;
        }

        if (lista.length >= 15) {
            setErro("A lista pode ter no máximo 15 elementos.");
            return;
        }

        atualizarLista(inserirElemento(lista, numero));
        setValor("");
        setMensagem(`Elemento ${numero} inserido.`);
    }

    function remover(indice) {
        const elemento = lista[indice];

        atualizarLista(removerElemento(lista, indice));
        setMensagem(`Elemento ${elemento} removido.`);
    }

    function pesquisar() {

        if (
            pesquisa.trim() === "" ||
            !Number.isFinite(Number(pesquisa))
        ) {
            setErro("Introduz um valor válido para pesquisar.");
            return;
        }

        const indice = pesquisarElemento(lista, Number(pesquisa));

        setIndiceAtivo(indice);
        setIndicesComparados([]);
        setErro("");

        if (indice === -1) {
            setMensagem("Elemento não encontrado.");
        } else {
            setMensagem(`Elemento encontrado no índice ${indice}.`);
        }
    }

    function ordenar() {
        atualizarLista(bubbleSort(lista));
        setOrdenado(true);
        setMensagem("Lista ordenada por ordem crescente.");
    }

    function gerarLista() {
        const novaLista = Array.from(
            { length: 8 },
            () => Math.floor(Math.random() * 100) + 1
        );

        atualizarLista(novaLista);
        setMensagem("Nova lista gerada aleatoriamente.");
    }

    function reiniciar() {
        atualizarLista([...listaInicial]);
        setValor("");
        setPesquisa("");
    }

    function executarPasso() {

        if (ordenado || lista.length < 2) {
            return;
        }

        const novaLista = [...lista];

        const primeiro = novaLista[j];
        const segundo = novaLista[j + 1];

        setIndiceAtivo(-1);
        setIndicesComparados([j, j + 1]);
        setComparacoes(anterior => anterior + 1);
        setErro("");

        let texto = `Comparação: ${primeiro} e ${segundo}.`;

        if (primeiro > segundo) {

            const auxiliar = novaLista[j];

            novaLista[j] = novaLista[j + 1];
            novaLista[j + 1] = auxiliar;

            setTrocas(anterior => anterior + 1);

            texto += " Troca efetuada.";

        } else {
            texto += " Não é necessário trocar.";
        }

        setLista(novaLista);

        let novoI = i;
        let novoJ = j + 1;

        if (novoJ >= novaLista.length - 1 - i) {
            novoI++;
            novoJ = 0;
        }

        setI(novoI);
        setJ(novoJ);

        if (novoI >= novaLista.length - 1) {
            setOrdenado(true);
            texto += " Ordenação concluída!";
        }

        setMensagem(texto);
    }

    function formatar(numero) {
        return numero === null
            ? "—"
            : numero.toLocaleString("pt-PT", {
                maximumFractionDigits: 2
            });
    }

    return (

        <Container className="py-4">

            <div className="text-center mb-4">

                <FaListOl
                    size={48}
                    style={{ color: "#247650" }}
                />

                <h1 className="titulo-principal mt-3">
                    Arrays e listas
                </h1>

                <p className="lead">
                    Organização e manipulação de coleções de dados.
                </p>

            </div>

            {/* 1. APRENDER */}

            <Card className="mb-4 shadow-sm">

                <Card.Body>

                    <h3>1. Aprender</h3>

                    <p>
                        Um array permite armazenar uma coleção de
                        elementos, identificados pela sua posição.
                    </p>

                    <p>
                        Em Python, as listas permitem armazenar,
                        consultar e modificar conjuntos de valores.
                        Em JavaScript, utilizamos frequentemente arrays.
                    </p>

                    <Table striped bordered responsive>

                        <thead>
                            <tr>
                                <th>Conceito</th>
                                <th>Descrição</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td>Elemento</td>
                                <td>Valor armazenado na coleção.</td>
                            </tr>
                            <tr>
                                <td>Índice</td>
                                <td>Posição de um elemento.</td>
                            </tr>
                            <tr>
                                <td>Comprimento</td>
                                <td>Número de elementos.</td>
                            </tr>
                            <tr>
                                <td>Inserção</td>
                                <td>Adição de um elemento.</td>
                            </tr>
                            <tr>
                                <td>Remoção</td>
                                <td>Eliminação de um elemento.</td>
                            </tr>
                            <tr>
                                <td>Pesquisa</td>
                                <td>Localização de um valor.</td>
                            </tr>
                            <tr>
                                <td>Ordenação</td>
                                <td>Organização dos elementos.</td>
                            </tr>
                        </tbody>

                    </Table>

                    <Alert variant="success">
                        Em Python e JavaScript, o primeiro elemento
                        de uma lista ou array tem o índice 0.
                    </Alert>

                </Card.Body>

            </Card>

            {/* 2. COMPREENDER */}

            <Card className="mb-4 shadow-sm">

                <Card.Body>

                    <h3>2. Compreender</h3>

                    <h5>Criação e acesso a uma lista em Python</h5>

                    <pre className="bg-light p-3 rounded">
                        {`numeros = [35, 12, 48, 7, 23]

print(numeros[0])
print(numeros[2])
print(len(numeros))`}
                    </pre>

                    <h5>Inserção e remoção</h5>

                    <pre className="bg-light p-3 rounded">
                        {`numeros.append(50)
numeros.pop(1)

print(numeros)`}
                    </pre>

                    <h5>Percorrer uma lista</h5>

                    <pre className="bg-light p-3 rounded">
                        {`for numero in numeros:
    print(numero)`}
                    </pre>

                    <h5>Operações estatísticas</h5>

                    <pre className="bg-light p-3 rounded">
                        {`print(sum(numeros))
print(sum(numeros) / len(numeros))
print(min(numeros))
print(max(numeros))`}
                    </pre>

                    <h5>Algoritmo Bubble Sort</h5>

                    <p>
                        Compara elementos adjacentes e troca-os
                        quando não estão na ordem pretendida.
                        Repete o processo até ordenar a lista.
                    </p>

                    <pre className="bg-light p-3 rounded">
                        {`def bubble_sort(lista):
    n = len(lista)

    for i in range(n - 1):
        for j in range(n - 1 - i):
            if lista[j] > lista[j + 1]:
                auxiliar = lista[j]
                lista[j] = lista[j + 1]
                lista[j + 1] = auxiliar

    return lista

numeros = [35, 12, 48, 7, 23]

print(bubble_sort(numeros))`}
                    </pre>

                </Card.Body>

            </Card>

            {/* 3. EXPERIMENTAR */}

            <Card className="mb-4 shadow-sm">

                <Card.Body>

                    <h3>3. Experimentar</h3>

                    <p>
                        Manipula os elementos da lista e observa
                        o resultado de cada operação.
                    </p>

                    <VisualizadorArray
                        lista={lista}
                        indiceAtivo={indiceAtivo}
                        indicesComparados={indicesComparados}
                        onRemover={remover}
                    />

                    <Row className="g-3 mb-3">

                        <Col md={6}>

                            <Form.Label>
                                Novo elemento
                            </Form.Label>

                            <Form.Control
                                type="number"
                                value={valor}
                                onChange={e => setValor(e.target.value)}
                            />

                            <Button
                                variant="success"
                                className="mt-2"
                                onClick={inserir}
                            >
                                Inserir elemento
                            </Button>

                        </Col>

                        <Col md={6}>

                            <Form.Label>
                                Valor a pesquisar
                            </Form.Label>

                            <Form.Control
                                type="number"
                                value={pesquisa}
                                onChange={e => setPesquisa(e.target.value)}
                            />

                            <Button
                                variant="success"
                                className="mt-2"
                                onClick={pesquisar}
                            >
                                Pesquisar
                            </Button>

                        </Col>

                    </Row>

                    <div className="d-flex flex-wrap gap-2 mb-3">

                        <Button
                            variant="outline-success"
                            onClick={gerarLista}
                        >
                            Gerar lista aleatória
                        </Button>

                        <Button
                            variant="outline-success"
                            onClick={ordenar}
                        >
                            Ordenar lista
                        </Button>

                        <Button
                            variant="outline-secondary"
                            onClick={reiniciar}
                        >
                            Reiniciar
                        </Button>

                    </div>

                    {erro && (
                        <Alert variant="danger">
                            {erro}
                        </Alert>
                    )}

                    {mensagem && (
                        <Alert variant="info">
                            {mensagem}
                        </Alert>
                    )}

                    <hr />

                    <h5>Estatísticas da lista</h5>

                    <Table striped bordered responsive>

                        <thead>
                            <tr>
                                <th>Elementos</th>
                                <th>Soma</th>
                                <th>Média</th>
                                <th>Mínimo</th>
                                <th>Máximo</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td>{lista.length}</td>
                                <td>{formatar(calcularSoma(lista))}</td>
                                <td>{formatar(calcularMedia(lista))}</td>
                                <td>{formatar(obterMinimo(lista))}</td>
                                <td>{formatar(obterMaximo(lista))}</td>
                            </tr>
                        </tbody>

                    </Table>

                    <hr />

                    <h5>Bubble Sort — passo a passo</h5>

                    <p>
                        Executa uma comparação de cada vez e observa
                        os elementos destacados na lista.
                    </p>

                    <GraficoBubbleSort
                        lista={lista}
                        indicesComparados={indicesComparados}
                        ordenado={ordenado}
                    />

                    <Button
                        variant="success"
                        onClick={executarPasso}
                        disabled={ordenado || lista.length < 2}
                    >
                        Executar próximo passo
                    </Button>

                    <Row className="mt-3 g-3 text-center">

                        <Col md={6}>
                            <Card className="bg-light p-3">
                                Comparações
                                <h3>{comparacoes}</h3>
                            </Card>
                        </Col>

                        <Col md={6}>
                            <Card className="bg-light p-3">
                                Trocas
                                <h3>{trocas}</h3>
                            </Card>
                        </Col>

                    </Row>
                    <ProgressBar
                        className="mt-4"
                        variant="success"
                        animated={!ordenado && comparacoes > 0}
                        now={
                            ordenado || lista.length < 2
                                ? 100
                                : Math.round(
                                    comparacoes /
                                    (lista.length * (lista.length - 1) / 2)
                                    * 100
                                )
                        }
                    />
                    {ordenado && (
                        <Alert variant="success" className="mt-3">
                            A lista encontra-se ordenada!
                        </Alert>
                    )}

                </Card.Body>

            </Card>

            {/* Questionário */}

            <Questionario
                titulo="4. Avaliar conhecimentos"
                perguntas={questionarioArrays}
                tema="Arrays e listas"
            />

            <Button
                as={Link}
                to="/programacao"
                variant="outline-success"
            >
                Voltar à Programação
            </Button>

        </Container>
    );
}

export default ArraysListas;
