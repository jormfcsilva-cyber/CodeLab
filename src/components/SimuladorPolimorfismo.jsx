import { useState } from "react";

import {
    Card,
    Row,
    Col,
    Button,
    Badge,
    Alert
} from "react-bootstrap";

import {
    FaCar,
    FaMotorcycle,
    FaChargingStation,
    FaPowerOff,
    FaTerminal,
    FaRedo,
    FaCode,
    FaCheckCircle,
    FaTrash
} from "react-icons/fa";

import { criarFrota } from "../utils/veiculosPolimorfismo";


// Configuração visual dos veículos

const configuracoes = [
    {
        icone: FaCar,
        classe: "AutomovelPolimorfico"
    },
    {
        icone: FaMotorcycle,
        classe: "MotocicloPolimorfico"
    },
    {
        icone: FaChargingStation,
        classe: "EletricoPolimorfico"
    }
];


function SimuladorPolimorfismo() {

    const [frota, setFrota] = useState(criarFrota);

    const [ativos, setAtivos] = useState([]);

    const [historico, setHistorico] = useState([]);

    const [codigoExecutado, setCodigoExecutado] = useState("");

    const [totalChamadas, setTotalChamadas] = useState(0);


    // Executar o método ligar() num único veículo

    function ligarVeiculo(indice) {

        const veiculo = frota[indice];

        const resultado = veiculo.ligar();

        setAtivos(anteriores =>

            anteriores.includes(indice)
                ? anteriores
                : [...anteriores, indice]

        );

        setHistorico(anterior => [
            ...anterior,
            resultado
        ]);

        setTotalChamadas(anterior => anterior + 1);

        setCodigoExecutado(
            `frota[${indice}].ligar();`
        );
    }


    // Executar o mesmo método em todos os veículos

    function ligarTodos() {

        const resultados = [];

        frota.forEach(veiculo => {

            resultados.push(veiculo.ligar());

        });

        setAtivos(
            frota.map((_, indice) => indice)
        );

        setHistorico(anterior => [
            ...anterior,
            ...resultados
        ]);

        setTotalChamadas(
            anterior => anterior + frota.length
        );

        setCodigoExecutado(
            `frota.forEach(veiculo => {
    console.log(veiculo.ligar());
});`
        );
    }


    // Limpar apenas a consola

    function limparConsola() {

        setHistorico([]);
        setCodigoExecutado("");
    }


    // Reiniciar toda a experiência

    function reiniciar() {

        setFrota(criarFrota());
        setAtivos([]);
        setHistorico([]);
        setCodigoExecutado("");
        setTotalChamadas(0);
    }


    return (

        <div className="my-4">

            {/* Cabeçalho */}

            <div className="text-center mb-4">

                <h4 className="text-success">

                    Simulador de Polimorfismo

                </h4>

                <p className="text-muted">

                    Uma interface comum,
                    diferentes comportamentos.

                </p>

            </div>


            {/* Frota de veículos */}

            <Row className="g-3 mb-4">

                {frota.map((veiculo, indice) => {

                    const Icone = configuracoes[indice].icone;

                    const ligado = ativos.includes(indice);

                    return (

                        <Col
                            key={indice}
                            xs={12}
                            md={4}
                        >

                            <Card
                                className="shadow-sm h-100"
                                border={
                                    ligado
                                        ? "success"
                                        : "secondary"
                                }
                            >

                                <Card.Body className="text-center">

                                    <Icone
                                        size={55}
                                        color="#247650"
                                        className="mb-3"
                                    />

                                    <h5>

                                        {veiculo.marca}{" "}
                                        {veiculo.modelo}

                                    </h5>

                                    <p
                                        className="text-muted small"
                                        style={{
                                            overflowWrap: "anywhere"
                                        }}
                                    >

                                        {configuracoes[indice].classe}

                                    </p>

                                    <p>

                                        Ano: {veiculo.ano}

                                    </p>

                                    <Badge
                                        bg={
                                            ligado
                                                ? "success"
                                                : "secondary"
                                        }
                                        className="mb-3"
                                    >

                                        {ligado ? (

                                            <>
                                                <FaCheckCircle
                                                    className="me-1"
                                                />

                                                Ligado
                                            </>

                                        ) : (

                                            <>
                                                <FaPowerOff
                                                    className="me-1"
                                                />

                                                Desligado
                                            </>

                                        )}

                                    </Badge>

                                    <Button
                                        variant="outline-success"
                                        className="w-100"
                                        onClick={() =>
                                            ligarVeiculo(indice)
                                        }
                                    >

                                        <FaPowerOff
                                            className="me-2"
                                        />

                                        ligar()

                                    </Button>

                                </Card.Body>

                            </Card>

                        </Col>

                    );

                })}

            </Row>


            {/* Execução coletiva */}

            <Button
                variant="success"
                size="lg"
                className="w-100 mb-4"
                onClick={ligarTodos}
            >

                <FaPowerOff className="me-2" />

                Ligar todos os veículos

            </Button>


            {/* Código executado */}

            <Card className="shadow-sm mb-4">

                <Card.Body>

                    <h5 className="text-success">

                        <FaCode className="me-2" />

                        Chamada polimórfica

                    </h5>

                    <pre className="bg-dark text-light p-3 rounded mb-0">

                        <code>{

                            codigoExecutado ||

                            `frota.forEach(veiculo => {
    console.log(veiculo.ligar());
});`

                        }</code>

                    </pre>

                </Card.Body>

            </Card>


            {/* Consola de execução */}

            <Card className="shadow-sm mb-4">

                <Card.Header className="bg-dark text-light">

                    <FaTerminal className="me-2" />

                    Consola de execução

                </Card.Header>

                <Card.Body
                    style={{
                        backgroundColor: "#18211c",
                        color: "#9ce8b4",
                        fontFamily: "monospace",
                        minHeight: "150px",
                        maxHeight: "300px",
                        overflowY: "auto"
                    }}
                >

                    {historico.length === 0 ? (

                        <p className="text-light mb-0">

                            A aguardar a execução
                            de um método...

                        </p>

                    ) : (

                        historico.map((mensagem, indice) => (

                            <div
                                key={indice}
                                className="mb-2"
                            >

                                {"> "} {mensagem}

                            </div>

                        ))

                    )}

                </Card.Body>

                <Card.Footer>

                    <Button
                        variant="outline-secondary"
                        size="sm"
                        onClick={limparConsola}
                    >

                        <FaTrash className="me-2" />

                        Limpar consola

                    </Button>

                </Card.Footer>

            </Card>


            {/* Indicadores */}

            <Row className="g-3 mb-4">

                <Col xs={12} sm={6}>

                    <Card className="shadow-sm h-100">

                        <Card.Body className="text-center">

                            <h2 className="text-success">

                                {ativos.length}/{frota.length}

                            </h2>

                            <p className="text-muted mb-0">

                                Veículos ligados

                            </p>

                        </Card.Body>

                    </Card>

                </Col>

                <Col xs={12} sm={6}>

                    <Card className="shadow-sm h-100">

                        <Card.Body className="text-center">

                            <h2 className="text-primary">

                                {totalChamadas}

                            </h2>

                            <p className="text-muted mb-0">

                                Chamadas ao método ligar()

                            </p>

                        </Card.Body>

                    </Card>

                </Col>

            </Row>


            {/* Conclusão pedagógica */}

            <Alert variant="success">

                <h5>

                    <FaCheckCircle className="me-2" />

                    Onde está o polimorfismo?

                </h5>

                <p>

                    Todos os objetos recebem a mesma
                    chamada ao método ligar().

                </p>

                <p>

                    No entanto, cada objeto executa
                    a implementação definida na
                    sua própria classe.

                </p>

                <p className="mb-0">

                    Não foi necessário utilizar
                    estruturas if ou switch para
                    selecionar o comportamento
                    de cada veículo.

                </p>

            </Alert>


            {/* Reiniciar simulador */}

            <Button
                variant="outline-secondary"
                onClick={reiniciar}
            >

                <FaRedo className="me-2" />

                Reiniciar simulador

            </Button>

        </div>

    );
}

export default SimuladorPolimorfismo;